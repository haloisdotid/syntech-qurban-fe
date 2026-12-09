# qurban-fe

Frontend starter for the IT SYNTECH 2026 workshop. The **backend API is already running** (ask the facilitator for the URL). You only write frontend code.

## Docs and links
- API (staging): https://qurban-api-staging.up.railway.app
- API docs (Notion): https://app.notion.com/p/431bc42a8b7f812799d1c403b1ecc357
- Hashtag: #ITSYNTECH2026

## Setup (10 minutes)
```bash
git clone <this repo> && cd qurban-fe
cp .env.example .env        # then set VITE_API_URL to the API URL you were given
npm install
npm run dev                 # http://localhost:5173
```
The page opens, but some parts show **TODO** boxes or red error messages. That is your work.

## The case
Buy a qurban animal in 3 steps. The price is **locked** at step 1 so the user knows the total from day one.

| Step | Page | Artifact |
|---|---|---|
| 1 | `pages/purchase/SelectType.jsx` | Wireframe step 1 |
| 2 (optional) | `pages/purchase/SelectLivestock.jsx` | Wireframe step 2 |
| 3 | `pages/purchase/SavingsPlan.jsx` | Step 3 |

## Project map = artifact map
```
src/
├─ App.jsx                         IA -> wizard routes
├─ api/client.js                   base URL from VITE_API_URL
├─ api/livestock.js                animal types, breeds, livestock (GET)
├─ api/purchases.js                purchases, savings plans (POST)
├─ utils/price.js                  locked price rule
├─ utils/installment.js            monthly installment
├─ store/PurchaseContext.jsx       user flow state: step 1-3
└─ pages/purchase/                 wireframes
```
Endpoints are documented in the API docs page you were given. Search the code for `TODO` to find every task.

## Missions
| Level | Goal | Where to look |
|---|---|---|
| 1 · Consume | Show animal types and breeds from the API with the locked price. Changing the animal type resets the breed. Lanjut is disabled until a breed is picked. | `api/livestock.js`, `utils/price.js`, `store/PurchaseContext.jsx`, `SelectType.jsx` |
| 2 · Build | Savings plan form: target date, months (1–12), monthly installment, then POST purchase + savings plan. | `api/purchases.js`, `utils/installment.js`, `SavingsPlan.jsx` |
| 3 · Bonus | Livestock list with filters (price, weight, age), search by code, and a working "Pilih & Lanjut". | `api/livestock.js`, `SelectLivestock.jsx` |

## Ground rules
1. Write the **user story + acceptance criteria** (Given–When–Then) before you open an AI assistant.
2. Every prompt names its artifact: table, endpoint, wireframe step, and the files it may touch.
3. Read the diff. Do not accept what you cannot explain.
4. Test with your own acceptance criteria, including the "Lewati" path.

## Prompt template
```
Implement <file> (Wireframe <step>).
Data: <endpoint(s)> (<ERD table>).
Rules: <business rule, e.g. locked price>.
Acceptance criteria:
  Given ... When ... Then ...
Only change: <files>. Do not touch anything else.
```

## Stuck?
Reference solutions live on branches (peek only after trying):
```bash
git checkout solution/level-1   # Level 1 done
git checkout solution/level-2   # Level 1 + 2 done
git checkout solution/full      # everything
```
To go back: `git checkout main`. Commit or stash your work before switching.

## `backend/` (facilitator only)
The workshop API source lives in `backend/` and is already deployed. **Attendees do not need it and should not edit it.** To run it locally: `cd backend && npm install && npm start` (http://localhost:3000), then set `VITE_API_URL=http://localhost:3000`.
