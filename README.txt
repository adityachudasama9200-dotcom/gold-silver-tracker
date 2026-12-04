GOLD & SILVER TRACKER INDIA — ANDROID INSTALLABLE WEB APP

Includes:
- 24K/999 gold and 999 silver.
- INR ₹ per gram, per 10 grams and per kg.
- 100g indicative estimate including 3% GST.
- Separate gold and silver target prices.
- Custom weight calculator for gold and silver: enter any weight in grams, kilograms or milligrams.
- Refresh every 2 minutes while open.

IMPORTANT: Do not open index.html from your phone's file manager. It opens as content:// and browser security blocks the live API call. The site must be deployed over HTTPS with its Netlify function.

EASIEST DEPLOYMENT (requires a computer or someone to help):
1. Extract this ZIP.
2. Put the extracted folder in a GitHub repository.
3. In Netlify, choose Add new site > Import an existing project > GitHub.
4. Select the repository and deploy. Netlify reads netlify.toml and deploys the function.
5. Open the generated https://....netlify.app address in Chrome on Android.
6. Chrome menu ⋮ > Install app / Add to Home screen.

After deployment, test the data endpoint by opening https://YOUR-SITE.netlify.app/api/prices . It should show JSON containing both gold and silver. If it shows an error, the price provider may be down or rate-limited.

PRICE SOURCE:
OroPocket public endpoint, https://api.oropocket.com/public/prices. It supplies buy/sell rates in INR per gram, GST, 24-hour change and timestamp for both metals. This is an indicative tradeable quote, not an MCX/IBJA benchmark. It is best-effort and has a documented limit of 10 requests per 60 seconds. This app polls every 2 minutes.

GST estimate uses the feed's GST value for one gram, multiplied by 100. Dealer premium, packaging, making charges and delivery are not included.
Target alerts are evaluated while the app is open. Background push notifications are not included.
This ZIP is an installable web-app source package, not a signed Android APK.
