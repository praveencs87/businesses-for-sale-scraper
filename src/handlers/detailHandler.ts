import { Actor } from 'apify';
import { ScraperInput, OutputData, SELECTORS } from '../config.js';

export async function handleDetailPage(
    context: any,
    input: ScraperInput,
    state: { extractedCount: number }
): Promise<void> {
    const { page, request, log } = context;

    log.info(`Extracting business data from: ${request.url}`);

    if (input.maxItems && state.extractedCount >= input.maxItems) {
        log.info('Max items reached. Skipping extraction.');
        return;
    }

    try {
        await page.waitForSelector(SELECTORS.DETAIL_TITLE, { timeout: 15000 });
    } catch (e) {
        log.warning(`Timeout waiting for title on ${request.url}`);
    }

    const title = await page.locator(SELECTORS.DETAIL_TITLE).first().textContent().catch(() => '') || '';
    const location = await page.locator(SELECTORS.DETAIL_LOCATION).first().textContent().catch(() => '') || '';
    const category = await page.locator(SELECTORS.DETAIL_CATEGORY).first().textContent().catch(() => '') || '';
    
    // Financials usually sit in a specific definition list (<dl>) or highlighted box
    const getFinancial = async (selectorList: string) => {
        const selectors = selectorList.split(',').map(s => s.trim());
        for (const selector of selectors) {
            // Because our config contains pseudo-selectors like :contains, we should use playwright's filter or evaluate safely
            if (selector.includes(':contains')) {
                const parts = selector.split(':contains("');
                const tag = parts[0].trim();
                const text = parts[1].split('")')[0];
                const followingNode = parts[1].split('") + ')[1];

                const value = await page.evaluate(({tag, text, followingNode}: any) => {
                    const dts = Array.from(document.querySelectorAll(tag));
                    const targetDt = dts.find(dt => dt.textContent?.includes(text));
                    if (targetDt && targetDt.nextElementSibling && targetDt.nextElementSibling.tagName.toLowerCase() === followingNode) {
                        return targetDt.nextElementSibling.textContent?.trim();
                    }
                    return null;
                }, {tag, text, followingNode});
                
                if (value) return value;
            } else {
                const val = await page.locator(selector).first().textContent().catch(() => null);
                if (val) return val;
            }
        }
        return '';
    };

    const askingPrice = await getFinancial(SELECTORS.DETAIL_ASKING_PRICE);
    const turnover = await getFinancial(SELECTORS.DETAIL_TURNOVER);
    const netProfit = await getFinancial(SELECTORS.DETAIL_NET_PROFIT);

    const description = await page.evaluate((selector: string) => {
        const el = document.querySelector(selector);
        return el ? (el as HTMLElement).innerText.trim() : '';
    }, SELECTORS.DETAIL_DESC);

    const data: OutputData = {
        url: request.url,
        title: title.replace(/\s+/g, ' ').trim(),
        location: location.replace(/\s+/g, ' ').trim(),
        category: category.replace(/\s+/g, ' ').trim(),
        askingPrice: askingPrice.replace(/\s+/g, ' ').trim(),
        turnover: turnover.replace(/\s+/g, ' ').trim(),
        netProfit: netProfit.replace(/\s+/g, ' ').trim(),
        description,
        scrapedAt: new Date().toISOString(),
    };

    if (data.title) {
        await Actor.pushData(data);
        await Actor.charge({ eventName: 'lead-extracted', count: 1 });
        state.extractedCount++;
        log.info(`✅ SAVED: ${data.title} (${state.extractedCount}/${input.maxItems || 'unlimited'})`);
    } else {
        log.warning(`Failed to extract core data from: ${request.url}`);
    }
}
