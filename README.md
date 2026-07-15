# Businesses For Sale Scraper

**Scrape business listings, asking prices, cash flow, and turnover data from BusinessesForSale.com.**

The Businesses For Sale Scraper is the premier tool for private equity firms, search funds, business brokers, and entrepreneurs seeking to extract M&A intelligence and discover investment opportunities.

## What can this Crawler do?

- ✅ **Extract Listings** - Title, location, and business category.
- ✅ **Financial Data** - Robustly parse the Asking Price, Sales Revenue/Turnover, and Net Profit/Cash Flow metrics.
- ✅ **Detailed Descriptions** - Pull the full text description of the opportunity.
- ✅ **Export formats** - JSON, CSV, Excel, HTML.

## Why scrape BusinessesForSale.com?

As the world's largest marketplace for buying and selling businesses, this data is a goldmine for:

- 🎯 **M&A Targets** - Build a pipeline of acquisition targets in specific industries and locations.
- 📊 **Valuation Research** - Analyze asking price multiples against reported cash flow and turnover.
- 📍 **Competitor Intelligence** - Monitor which competitors in your industry are quietly seeking buyers.

## What data can you extract?

| Data Field | Description | Example |
|------------|-------------|---------|
| **url** | Link to the listing | "https://us.businessesforsale.com/us/..." |
| **title** | Listing title | "Highly Profitable SaaS Company for Sale" |
| **location** | Business location | "Austin, Texas" |
| **category**| Industry | "Software Businesses" |
| **askingPrice**| Target price | "$1,500,000" |
| **turnover**| Sales revenue | "$850,000" |
| **netProfit**| Cash flow | "$350,000" |
| **description**| Full pitch | "We are offering an established B2B SaaS..." |

## How to use

1. **Click "Try for free"** to start.
2. **Enter your input** - Provide search URLs from BusinessesForSale (e.g. `https://us.businessesforsale.com/us/search/restaurants-for-sale`).
3. **Configure options** - Set the maximum number of businesses to extract.
4. **Proxy Settings** - **IMPORTANT:** Apify Datacenter proxies are highly recommended.
5. **Start the scraper** - Click Start.

## Cost to scrape

This actor operates on a Pay-Per-Event (PPE) model:
- You pay **$0.05 per 1,000 runs** (Start event).
- You pay **$2.00 per 1,000 listings** extracted.

## Is it legal?

Yes, scraping publicly available marketplace listings is generally legal for public data. Ensure you respect rate limits and terms of service.

---

**License**: Apache-2.0 | **Version**: 1.0
