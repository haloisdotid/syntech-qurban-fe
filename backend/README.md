# qurban-api

Workshop backend for the Qurban purchase flow. Express, in-memory data, **no database**. Attendees only consume it.

## Run locally
```bash
npm install
npm start        # http://localhost:3000
npm test
```

## Deploy to Railway
1. Push this folder to a GitHub repo.
2. Railway → New Project → Deploy from GitHub repo.
3. Railway detects Node and runs `npm start`. It injects `PORT` automatically; no variables needed.
4. Settings → Networking → Generate Domain. That URL is the `VITE_API_URL` for the FE repo.
5. Check `GET <url>/health` returns `{"status":"ok"}`.

Tips for the workshop day:
- Use the **Hobby plan or keep it warm**: open `/health` a few minutes before the session so the first call is not slow.
- State is shared by all attendees and resets on every restart. `POST /admin/reset` clears purchases and savings plans.
- Livestock is not reserved by purchases, so many attendees can pick the same animal.

## Endpoints
| Method | Path | ERD table |
|---|---|---|
| GET | `/health` | n/a |
| GET | `/animal-types` | md_jenis_hewan |
| GET | `/breeds?animalTypeId=` | md_jenis_ternak |
| GET | `/livestock?breedId=&status=&code=&minPrice=&maxPrice=&minWeightKg=&maxWeightKg=&maxAgeMonths=` | md_kode_ternak |
| GET | `/livestock/:id` | md_kode_ternak |
| POST | `/purchases` | tx_beli_qurban |
| GET | `/purchases/:id` | tx_beli_qurban |
| POST | `/savings-plans` | tx_tabungan_qurban |
| GET | `/savings-plans/:id` | tx_tabungan_qurban |
| POST | `/admin/reset` | workshop helper |

Success: `{ "data": ... }`. Error: `{ "error": { "code", "message", "details?" } }`.

## Business rules
- **Locked price** (`lockedPrice`): picking a livestock locks that livestock's `price`; skipping ("Lewati", `livestockId: null`) locks the breed's `standardPrice`.
- **Installment**: `monthlyInstallment = ceil(lockedPrice / months)`, `months` 1 to 12, `targetDate` in the future.
- A savings plan requires a purchase with `purchaseType: "savings"`, one plan per purchase.
