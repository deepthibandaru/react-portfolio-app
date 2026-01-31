# React Portfolio Preview

This is a lightweight React preview of the portfolio using CDN React + Babel (no build step).

How to preview locally:

```bash
cd react-portfolio-app
python3 -m http.server 8001
# open http://localhost:8001/index.html
```

Notes:
- Images are referenced from `../angular-portfolio-app/assets/images/aurora/` to avoid duplicating binary assets.
- For a production-ready React app, convert this to a Vite or Create React App project and bundle assets.
