export interface ScraperInput {
    startUrls: Array<{ url: string }>;
    maxItems?: number;
    proxyConfiguration?: {
        useApifyProxy?: boolean;
        apifyProxyGroups?: string[];
        apifyProxyCountry?: string;
    };
}

export interface OutputData {
    url: string;
    title: string;
    location: string;
    category: string;
    askingPrice: string;
    turnover: string;
    netProfit: string;
    description: string;
    scrapedAt: string;
}

export const SELECTORS = {
    LISTING_LINK: 'a.result-title, a[href*="/search/buy/"], .result-card a',
    DETAIL_TITLE: 'h1',
    DETAIL_LOCATION: '.location, [itemprop="addressLocality"]',
    DETAIL_CATEGORY: '.category, [itemprop="industry"]',
    DETAIL_ASKING_PRICE: '.asking-price, dl dt:contains("Asking Price") + dd',
    DETAIL_TURNOVER: '.turnover, dl dt:contains("Turnover") + dd, dl dt:contains("Sales Revenue") + dd',
    DETAIL_NET_PROFIT: '.net-profit, dl dt:contains("Net Profit") + dd, dl dt:contains("Cash Flow") + dd',
    DETAIL_DESC: '.description, [itemprop="description"]',
    PAGINATION_NEXT: 'a.next, a.pager-next, [aria-label="Next"]'
};

export const CONFIG = {
    MAX_RETRIES: 3,
    REQUEST_TIMEOUT: 60000,
    MAX_CONCURRENCY: 3,
};
