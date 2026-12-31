# Shabbir portfolio (Next.js)

```
npm install
npm run dev      # http://localhost:3000
```

Deploy on Vercel: push to GitHub (framework preset: Next.js).

## Chat assistant (Gemini + Google Sheet)
1. Get a free API key from Google AI Studio.
2. Create a Google Sheet. Extensions > Apps Script, paste `apps-script/Code.gs`.
   Project Settings > Script properties > add `SECRET` (a long random text).
   Deploy > New deployment > Web app > Execute as: Me, Access: Anyone. Copy the Web app URL.
3. In Vercel: Settings > Environment Variables, add `GEMINI_API_KEY`, `SHEET_WEBHOOK_URL`, `SHEET_SECRET` (same text as SECRET). Redeploy.
4. Locally: copy `.env.example` to `.env.local` and fill it.

Edit what the assistant knows in `components/knowledge.js`.
