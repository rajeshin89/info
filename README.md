# rajeshr2r.com

The source of my portfolio site: experience, four working prototypes, and articles on product management, AI products and marketing.

**Live site:** https://www.rajeshr2r.com

## What's inside

| Path | Contents |
|---|---|
| `index.html` | Home page, with a standard view and a chat-style view |
| `articles/` | Articles as web pages, plus Markdown copies to read on GitHub |
| `OneStopShop.html` | One Stop Shop, a unified shopping app concept |
| `SubscriptionApp.html` | Subscription Manager Pro, a recurring-spend tracker concept |
| `SOSAPP.html` | Social Score, a risk-signal dashboard concept |
| `DataVisual.html` | Data Visualization, which turns a CSV into charts |
| `style.css`, `app.js`, `nav.js` | Shared styles, chat view and mobile menu |
| `vendor/` | Chart.js, Papa Parse and Lucide, stored here instead of loaded from a CDN |

The prototypes use sample data. The companies, people and figures in them are illustrative.

## How it's built

Plain HTML, CSS and JavaScript, with no framework and no build step. GitHub Pages publishes the `main` branch.

To run it on your computer:

```bash
git clone https://github.com/rajeshin89/info.git
cd info
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Privacy and security

- A Content Security Policy on every page limits what can load.
- CSV files opened in Data Visualization stay in your browser.
- Visits are counted with Cloudflare Web Analytics, which doesn't use cookies.
- To report a security problem, see [SECURITY.md](SECURITY.md).

## Contact

Rajesh Kumar Kandasamy, Product Manager, Tamil Nadu, India

[LinkedIn](https://www.linkedin.com/in/rajeshr2r/) · [Email](mailto:rajeshr2r@gmail.com) · [GitHub profile](https://github.com/rajeshin89)
