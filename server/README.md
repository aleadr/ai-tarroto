# Tarroto Server (The Oracle) 🔮

This is the backend API for Tarroto, built as a **Cloudflare Worker** using the **Hono** framework. It handles the connection to the Mistral-Nemo AI model.

> **Note:** For the full project overview and frontend instructions, please refer to the [Main README](../README.md).

## 🛠️ Technical Setup

### 1. Installation
```bash
npm install
```

### 2. Secrets Management (Crucial)
This worker requires the `BLACKBOX_API_KEY` to function.

**Local Development:**
Create a `.dev.vars` file in this directory (it is gitignored):
```bash
# server/.dev.vars
BLACKBOX_API_KEY=your_api_key_here
```

**Production (Cloudflare):**
When deploying, you must upload the secret to Cloudflare:
```bash
npx wrangler secret put BLACKBOX_API_KEY
```

### 3. Commands

| Command | Description |
|Str|Str|
| `npm run dev` | Starts the local development server on port 8787 |
| `npm run deploy` | Deploys the worker to your Cloudflare account |

## ⚡ Tech Stack
- **Runtime:** Cloudflare Workers
- **Framework:** [Hono](https://hono.dev/) (Ultra-fast web standard edge framework)
- **AI Integration:** Blackbox AI (Mistral-Nemo)
