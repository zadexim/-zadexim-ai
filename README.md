# ZADEXIM AI

An early-stage export operations toolkit built for ZADEXIM. This is a working prototype, not yet a production service or an approved Claude Startups member.

## Features

- Buyer pipeline with add, edit, search, stage, follow-up dates and delete.
- Quotation drafts with USD totals, local storage, print-to-PDF.
- Shipment profitability calculator with wastage, FX, freight and commission.
- Local English email templates, with an optional live Claude Messages API integration.

All initial buyer records are fictional examples. Buyer records and quotations stay in the current browser's local storage. This is not a secure multi-user database; do not store confidential customer information on a shared device. There is no authentication for the local data UI and no automatic email sending.

## Run locally

Requires Node.js 22 or newer. No external packages are needed.

```sh
npm test
npm start
```

Open `http://127.0.0.1:3000`. Local templates and calculators work without an API key or internet access.

## Enable live Claude drafting

Copy `.env.example` to `.env` and set `ANTHROPIC_API_KEY` using your own Claude Console account, `ANTHROPIC_MODEL` to a model ID available to that account, and `APP_ACCESS_TOKEN` to a long random private passphrase. The API key is used on the server only. Never commit `.env`, API keys, credentials, or authentic buyer records. Enter the access passphrase in the writing assistant only when making a live request. Live requests send entered details to Anthropic and may incur usage charges. The passphrase gates requests but this is not a complete production authentication or rate-limit system; deploy only for trusted private use until these controls are implemented.

See https://platform.claude.com/docs/en/get-started for the current model IDs and first-party API setup. The API adapter uses `/v1/messages` and the configured version header. Live integration needs a valid account and is not verified against a live key in this prototype.

## Deploy separately on Netlify

Connect this Git repository as a **new** project (do not replace the existing ZADEXIM business website). Netlify uses `netlify.toml` to publish `public` and deploy the function `draft`. Set the three private environment variables described above in the new project's server/function environment, not in source code, if enabling live AI. Without these, the online dashboard and templates can be used as a demo and the live endpoint returns a configuration error. Do not enter real buyer information on a public demo.

A future public or multi-user service will need user authentication, authorized server storage, rate limits, logging practices and clear data handling policies. This project is not affiliated with Anthropic.
