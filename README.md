# qurban-fe (mock-api branch)

> **Backup branch.** The real API is down or the network is bad? This branch runs the same API **inside your browser** (`VITE_API_URL=mock`). Your code does not change: `api('/breeds?...')` works the same.
>
> Already working on another branch? Bring the mock with you:
> ```bash
> git checkout mock-api -- src/api/client.js src/api/mock.js src/api/mock-data.js .env.example
> ```
> Then set `VITE_API_URL=mock` in `.env`. Data resets on page reload.

Frontend starter for the IT SYNTECH 2026 workshop. The **backend API is already running** (ask the facilitator for the URL). **The UI is already finished: you never touch a page or CSS.** You only fill in the logic (API calls, rules, state) marked `TODO`.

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
The page opens, but some parts show red error messages such as `TODO Level 1: isi getAnimalTypes() ...`. That is your work. Every TODO is written in Indonesian.

## The case
Buy a qurban animal in 3 steps. The price is **locked** at step 1 so the user knows the total from day one.

| Step | Page | Artifact |
|---|---|---|
| 1 | `pages/purchase/SelectType.jsx` | Wireframe step 1 |
| 2 (optional) | `pages/purchase/SelectLivestock.jsx` | Wireframe step 2 |
| 3 | `pages/purchase/SavingsPlan.jsx` | Wireframe step 3 |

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
└─ pages/purchase/                 wireframes (UI done, do not edit)
```
Endpoints are documented in the API docs page you were given. Search the code for `TODO` to find every task. **Do not edit `pages/` or `index.css`.**

## Missions
| Level | Goal | Where to look (logic only) |
|---|---|---|
| 1 · Consume | Show animal types and breeds from the API. Compute the locked price. Changing the animal type resets the breed. | `api/livestock.js` (`getAnimalTypes`, `getBreeds`), `utils/price.js`, `store/PurchaseContext.jsx` |
| 2 · Build | Save the plan: POST purchase + savings plan, and compute the monthly installment. | `api/purchases.js`, `utils/installment.js` |
| 3 · Bonus | Livestock list with filters (price, weight, age) and search by code. | `api/livestock.js` (`getLivestock`) |

Finished = the red `TODO` messages are gone and the 3 steps work end to end, including the "Lewati" path.

## Ground rules
1. Write the **user story + acceptance criteria** (Given–When–Then) before you open an AI assistant.
2. Every prompt names its artifact: table, endpoint, wireframe step, and the files it may touch.
3. Read the diff. Do not accept what you cannot explain.
4. Test with your own acceptance criteria, including the "Lewati" path.

## Prompt template
```
Implement <function> in <file> (Wireframe <step>).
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
