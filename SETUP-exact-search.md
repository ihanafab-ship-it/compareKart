# Turn on exact product matches

Takes about 15 minutes, once. Both sites have terms about age, so **ask a parent or guardian to create the accounts**.

## 1. Get a search key (SerpApi)
1. Sign up at https://serpapi.com (free plan; check the current limit at https://serpapi.com/pricing).
2. Copy your **API key** from the dashboard. Treat it like a password: never put it in this website's files or on GitHub.

## 2. Create the helper (Cloudflare Worker)
1. Sign up at https://dash.cloudflare.com (free).
2. Open **Workers & Pages**, choose **Create**, pick the Hello World Worker, name it `comparekart-search` and **Deploy**.
3. Press **Edit code**, delete everything, paste all of `exact-search-worker.js`, and **Deploy**.
4. In the Worker's **Settings > Variables and Secrets**, add a **Secret** named `SERPAPI_KEY` and paste your key.
5. Copy the Worker's address (it ends in `.workers.dev`).

## 3. Connect the website
Open `exact-config.js` and paste the address between the quotes:

    window.EXACT_SEARCH_URL = 'https://comparekart-search.YOUR-NAME.workers.dev';

Save, reload Smart Shop, and upload a product photo.

## Good to know
- Each photo uses at least one search from your monthly limit, including photos uploaded by visitors to your site.
- The photo is sent to Google through SerpApi. The page says so while it searches.
- If the limit runs out or something fails, the app goes back to the Google Lens button.
- "Same item" appears only when Google reports an exact match. Home-made or unbranded things may only get look-alikes.
