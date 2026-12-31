# Digital Eric — agent backend

FastAPI service powering the portfolio chatbot. Deploys to FastAPI Cloud (Hobby, free).

## Local development (from this `agent/` directory)

```powershell
uv sync --locked                # Python 3.13 + exact versions from uv.lock
uv run pytest tests -q
uv run fastapi dev
```

Python is pinned in `.python-version` and `pyproject.toml`; package versions in `uv.lock`.
CI installs from the lockfile and FastAPI Cloud reads all three from this directory. To
upgrade a package, run `uv lock --upgrade-package <name>` and commit `uv.lock`.

## Deploy (from this `agent/` directory)

```powershell
uv tool install fastapi-cloud-cli   # one-time CLI install
fastapi login                       # one-time browser auth
fastapi deploy                      # packages THIS folder only
```

The Knowledge File is vendored at `agent/knowledge/digital-eric.md`. After editing the
canonical `knowledge/digital-eric.md` at repo root, re-copy it here before deploying —
CI fails if the two drift.

## Secrets (once, via CLI or dashboard)

```
fastapi cloud env set --secret GEMINI_API_KEY <key>      # aistudio.google.com
fastapi cloud env set GROQ_API_KEY <key>                 # optional fallback
fastapi cloud env set TELEGRAM_BOT_TOKEN <token>         # optional conversation push
fastapi cloud env set TELEGRAM_CHAT_ID <chat_id>
```

## Runtime settings

| Name              | Meaning                                                                                                                                                           |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ENVIRONMENT`     | Deployment stage. `production` (or `prod`) makes `ALLOWED_ORIGINS` mandatory.                                                                                     |
| `ALLOWED_ORIGINS` | Comma-separated browser origins allowed by CORS. If missing or blank, the app refuses to start in production and otherwise allows only the local Vite dev server. |

Then point the frontend at the app: Vercel env `VITE_CHAT_API_URL = https://<app>.fastapicloud.dev`.
