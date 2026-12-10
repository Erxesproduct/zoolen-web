# Manual Steps — Zoolen Niche Naturals (`zoolen.mn`)

The `erxes (3.0)` workspace for **Zoolen Niche Naturals** is currently `NOT SET`. Complete the following admin steps once the erxes 3.0 workspace and live merchant credentials are provisioned:

## 1. Provision erxes 3.0 Workspace & Domain
- Create/provision the **Zoolen Niche Naturals** erxes 3.0 workspace.
- Set `ERXES_API_URL` and `ERXES_APP_TOKEN` in Vercel Project Settings → Environment Variables.
- Connect custom domain `zoolen.mn` in Vercel and DNS.

## 2. QPay v2 Payment Setup (`[1.2]`)
- **Admin path:** `Settings → Payments → QPay`
- Configure Zoolen's QPay v2 merchant credentials (note: Zochil previously referenced QPay enabled on `zoolen.mn`).
- Set the following Vercel environment variables (never commit secrets to git):
  - `QPAY_BASE_URL=https://merchant.qpay.mn/v2`
  - `QPAY_USERNAME`
  - `QPAY_PASSWORD`
  - `QPAY_INVOICE_CODE`
  - `QPAY_CALLBACK_URL=https://zoolen.mn/api/payments/qpay/callback`
- Verify `GET /api/payments/qpay` returns `"mode": "live"`.

## 3. eBarimt PosAPI 3.0 Setup (`[1.3]`)
- **Admin path:** `Settings → Integrations → eBarimt (PosAPI)`
- Provision the merchant's PosAPI 3.0 endpoint, Merchant TIN, Branch No, and District Code.
- Set the following Vercel environment variables:
  - `EBARIMT_POSAPI_URL`
  - `EBARIMT_MERCHANT_TIN`
  - `EBARIMT_BRANCH_NO`
  - `EBARIMT_DISTRICT_CODE`
- Verify `GET /api/ebarimt` returns `"mode": "live"`.

## 4. Delivery Zones & Order Statuses (`[1.4]`)
- **Admin path:** `Settings → e-Commerce → Delivery Zones & Order Statuses`
- Mirror Zoolen's 5 official delivery zones (dispatch days: **Даваа, Лхагва, Бямба**):
  1. `ub_zone_a` — **Улаанбаатар А бүс**: `7,000₮` (24 цагт, хотын төвөөс 7 км радиус)
  2. `ub_zone_b` — **Улаанбаатар Б бүс**: `9,000₮` (2–3 хоногт, 12 км радиус хүртэл)
  3. `countryside_1` — **Орон нутаг 1 бүс**: `10,000₮` (3–7 хоногт)
  4. `countryside_2` — **Орон нутаг 2 бүс**: `12,000₮` (3–7 хоногт)
  5. `countryside_3` — **Орон нутаг 3 бүс**: `17,000₮` (3–7 хоногт)
- Mirror the 7 order statuses: `pending_payment` → `payment_verified` → `preparing` → `scheduled_dispatch` → `out_for_delivery` → `delivered` / `cancelled`.

## 5. Production Smoke Test (`[1.5]`)
- After setting live QPay and eBarimt environment variables, run a live 100₮ checkout to verify live QR rendering, callback settlement, and real DDTD/lottery issuance.
