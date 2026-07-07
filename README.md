# TRIGGER — Gaming Cafe Website

A bold dark-neon esports landing site for **TRIGGER Gaming Cafe** in Manipal, Udupi, Karnataka.

**Live location:** MS Apartments, Manipal, Vidyaratna Nagar, Udupi, Karnataka 576104
**Phone / WhatsApp:** +91 96639 01700
**Hours:** 9 AM – 11:30 PM daily

---

## Tech Stack
- **Frontend:** React 19 (CRA + CRACO), Tailwind CSS, shadcn/ui primitives, Phosphor Icons, react-fast-marquee, sonner
- **Backend:** FastAPI + MongoDB (Motor async driver)
- **Package manager:** yarn (frontend), pip (backend)

## Project Structure
```
/
├── frontend/          # React SPA
│   ├── src/
│   ├── package.json
│   ├── craco.config.js
│   └── vercel.json    # Vercel deploy config
├── backend/           # FastAPI API (deploy separately: Railway/Render/Fly)
│   ├── server.py
│   ├── requirements.txt
│   └── .env.example
└── README.md
```

---

## Local Development

### 1. Frontend
```bash
cd frontend
yarn install
# create .env
cat > .env <<EOF
REACT_APP_BACKEND_URL=http://localhost:8001
EOF
yarn start
```
Runs on `http://localhost:3000`.

### 2. Backend
```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
# create .env
cat > .env <<EOF
MONGO_URL=mongodb://localhost:27017
DB_NAME=trigger_cafe
CORS_ORIGINS=*
EOF
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

---

## Deploying to Vercel (Frontend Only)

Vercel is optimized for the **frontend**. The backend needs a separate host (Railway, Render, Fly.io, or any VPS with MongoDB).

### Step 1 — Deploy the backend somewhere first
Recommended: [Railway](https://railway.app) or [Render](https://render.com).
1. Create a new web service, connect this repo, set **root directory** to `backend/`.
2. Build command: `pip install -r requirements.txt`
3. Start command: `uvicorn server:app --host 0.0.0.0 --port $PORT`
4. Add env vars:
   - `MONGO_URL` — MongoDB Atlas URI (free tier: https://mongodb.com/atlas)
   - `DB_NAME` — e.g. `trigger_cafe`
   - `CORS_ORIGINS` — your Vercel domain, e.g. `https://trigger.vercel.app`
5. Note the public URL, e.g. `https://trigger-api.up.railway.app`.

### Step 2 — Deploy the frontend to Vercel
1. Go to [vercel.com/new](https://vercel.com/new) → Import this GitHub repo.
2. When prompted:
   - **Root Directory:** `frontend`
   - **Framework preset:** Create React App
   - **Build command:** `yarn build`
   - **Output directory:** `build`
3. Add environment variable:
   - `REACT_APP_BACKEND_URL` = the backend URL from Step 1 (e.g. `https://trigger-api.up.railway.app`)
4. Click **Deploy**.

Vercel will auto-redeploy on every `git push` to `main`.

---

## Environment Variables

### frontend/.env
| Key | Example | Notes |
|---|---|---|
| `REACT_APP_BACKEND_URL` | `https://trigger-api.up.railway.app` | No trailing slash. All API calls hit `${URL}/api/...` |

### backend/.env
| Key | Example | Notes |
|---|---|---|
| `MONGO_URL` | `mongodb+srv://user:pass@cluster/...` | MongoDB Atlas URI |
| `DB_NAME` | `trigger_cafe` | Database name |
| `CORS_ORIGINS` | `https://trigger.vercel.app,http://localhost:3000` | Comma-separated origins |

---

## Features
- Hero with kinetic marquee and city coordinates
- Games arsenal (Tetris bento grid with 12+ titles)
- PC specs (Control-Room grid) + Console bay (PS5/Xbox/Switch)
- Pricing packages (Quick Play ₹80/hr, Gamer Pass ₹350/5hr, Night Owl ₹600/night)
- Tournaments & events with prize pools
- Contact form (POST /api/contact → MongoDB) + WhatsApp deep links
- Google Maps embed with dark-mode CSS filter
- Fully responsive (mobile / tablet / desktop)

## API Endpoints
| Method | Path | Description |
|---|---|---|
| GET | `/api/` | Health check |
| POST | `/api/contact` | Submit contact / booking enquiry |
| GET | `/api/contact` | List submitted messages (add auth in prod) |

---

© TRIGGER Gaming Cafe · Made in Manipal
