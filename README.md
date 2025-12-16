# Currency Converter

A simple, real-time currency converter web application.

## How to Use

1. **Open** `index.html` in any web browser (double-click the file or right-click → Open with → Browser)
2. **Enter an amount** in the input field (default: 1)
3. **Select currencies** from the "From" and "To" dropdowns
4. **Click** "Get Exchange Rate" to convert
5. The result displays instantly below the button

## Features

- ✅ Real-time exchange rates from exchangerate-api.com
- ✅ 160+ currency codes supported
- ✅ Flag icons for each currency
- ✅ Instant conversion on button click
- ✅ Auto-fetches rates on page load

## What Was Fixed

- Fixed broken API endpoint (was using non-existent CDN URL)
- Corrected script loading order (`code.js` → `app.js`)
- Added proper error handling and logging
- Fixed "updateFlag" initialization error
- Added CORS-enabled API (exchangerate-api.com)

## Files

- `index.html` - Main HTML structure
- `app.js` - Core JavaScript logic and API calls
- `code.js` - Currency code to country code mapping
- `style.css` - Styling and layout

## Troubleshooting

If rates don't load:
- Check your internet connection
- Open DevTools (F12 → Console) to see detailed error logs
- Hard refresh the page (Ctrl+Shift+R)

---

**Enjoy converting!** 💱
