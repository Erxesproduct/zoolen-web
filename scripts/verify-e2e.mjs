import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const PORT = 3198;
const BASE_URL = `http://127.0.0.1:${PORT}`;

const catalogPath = path.join(process.cwd(), "src", "data", "catalog.json");
const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));

async function waitForServer(timeoutMs = 30000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      const res = await fetch(`${BASE_URL}/`);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Timed out waiting for Next.js server on ${BASE_URL}`);
}

async function run() {
  const nextBin = path.join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", String(PORT), "-H", "127.0.0.1"], {
    stdio: ["ignore", "pipe", "pipe"],
    shell: false,
    env: { ...process.env, NODE_ENV: "production" },
  });

  let stderrBuf = "";
  server.stderr.on("data", (chunk) => {
    stderrBuf += chunk.toString();
  });

  try {
    await waitForServer();
    console.log(`[e2e] Next.js production server ready at ${BASE_URL}`);

    // 1. Verify all storefront pages return 200
    const sampleSlug = catalog.products[0].slug;
    const routes = [
      "/",
      "/shop",
      "/ingredients",
      "/delivery",
      "/about",
      "/wishlist",
      "/cart",
      "/checkout",
      "/orders",
      "/account",
      `/products/${sampleSlug}`,
    ];

    for (const route of routes) {
      const res = await fetch(`${BASE_URL}${route}`);
      assert.equal(res.status, 200, `Expected HTTP 200 for ${route}, got ${res.status}`);
      const html = await res.text();
      assert.ok(html.length > 500, `Unexpectedly short HTML on ${route}`);
    }
    console.log(`[e2e] Verified ${routes.length} storefront pages (HTTP 200)`);

    // 2. Verify QPay & eBarimt status endpoints
    const qpayStatus = await fetch(`${BASE_URL}/api/payments/qpay`).then((r) => r.json());
    assert.equal(qpayStatus.provider, "QPay v2");
    assert.equal(qpayStatus.erxesAdminPath, "Settings → Payments → QPay");

    const ebarimtStatus = await fetch(`${BASE_URL}/api/ebarimt`).then((r) => r.json());
    assert.equal(ebarimtStatus.provider, "eBarimt PosAPI 3.0");
    assert.equal(ebarimtStatus.erxesAdminPath, "Settings → Integrations → eBarimt (PosAPI)");
    console.log("[e2e] Verified QPay & eBarimt API status endpoints");

    // 3. Individual (B2C) order in UB Zone A (7,000 MNT) with QPay
    // Product 604581 (89,000) + Product 500601 (55,000) + UB Zone A (7,000) = 151,000
    const b2cRes = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [
          { productId: 604581, quantity: 1 },
          { productId: 500601, quantity: 1 },
        ],
        deliveryZone: "ub_zone_a",
        paymentMethod: "qpay",
        ebarimtType: "individual",
        customer: {
          fullName: "Б.Анужин",
          phone: "88001122",
          email: "test@zoolen.mn",
          city: "Улаанбаатар",
          district: "Чингэлтэй дүүрэг",
          addressLine: "2-р хороо, Энхтайваны өргөн чөлөө 35-104",
        },
      }),
    });
    assert.equal(b2cRes.status, 201);
    const b2cData = await b2cRes.json();
    assert.equal(b2cData.ok, true);
    assert.equal(b2cData.order.subtotalMnt, 144000);
    assert.equal(b2cData.order.deliveryFeeMnt, 7000);
    assert.equal(b2cData.order.totalMnt, 151000);
    assert.equal(b2cData.order.deliveryZoneTitle, "Улаанбаатар А бүс");
    assert.ok(b2cData.order.qpayInvoice.deepLinks.length >= 6);
    assert.equal(b2cData.order.ebarimt.type, "individual");

    // Lookup order via GET API & Receipt page
    const lookupRes = await fetch(
      `${BASE_URL}/api/orders?orderNumber=${encodeURIComponent(b2cData.order.orderNumber)}`
    );
    assert.equal(lookupRes.status, 200);
    const receiptRes = await fetch(
      `${BASE_URL}/orders/${encodeURIComponent(b2cData.order.orderNumber)}`
    );
    assert.equal(receiptRes.status, 200);
    console.log(
      `[e2e] Verified B2C order ${b2cData.order.orderNumber}: subtotal=144,000 + UB Zone A 7,000 = 151,000 MNT`
    );

    // 4. Organization (B2B) order in Countryside Zone 3 (17,000 MNT)
    // Product 500618 (329,000) + Countryside Zone 3 (17,000) = 346,000
    const b2bRes = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: 500618, quantity: 1 }],
        deliveryZone: "countryside_3",
        paymentMethod: "bank_transfer",
        ebarimtType: "organization",
        companyRegister: "5123456",
        companyName: "Зөөлөн Натурал ХХК",
        customer: {
          fullName: "Д.Эрдэнэ",
          phone: "99112233",
          email: "b2b@zoolen.mn",
          city: "Орон нутаг",
          district: "Ховд",
          addressLine: "Ховд аймаг төв шуудан",
        },
      }),
    });
    assert.equal(b2bRes.status, 201);
    const b2bData = await b2bRes.json();
    assert.equal(b2bData.order.deliveryFeeMnt, 17000);
    assert.equal(b2bData.order.totalMnt, 346000);
    assert.equal(b2bData.order.ebarimt.type, "organization");
    assert.equal(b2bData.order.ebarimt.companyRegister, "5123456");
    console.log(
      `[e2e] Verified B2B order ${b2bData.order.orderNumber}: 346,000 MNT (Countryside Zone 3 + РД 5123456)`
    );

    // 5. Reject invalid 5-digit B2B company register
    const invalidB2b = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: 500601, quantity: 1 }],
        deliveryZone: "ub_zone_b",
        paymentMethod: "qpay",
        ebarimtType: "organization",
        companyRegister: "12345",
        customer: {
          fullName: "Тест",
          phone: "88001122",
          email: "",
          city: "Улаанбаатар",
          district: "Нисэх / Буянт-Ухаа",
          addressLine: "Тест хаяг",
        },
      }),
    });
    assert.equal(invalidB2b.status, 400);
    console.log("[e2e] Verified invalid 5-digit B2B company register rejected (HTTP 400)");
    console.log("[e2e] ALL CHECKS PASSED!");
  } catch (err) {
    if (stderrBuf) console.error("[e2e] Server stderr:\n", stderrBuf);
    throw err;
  } finally {
    server.kill("SIGTERM");
  }
}

run().catch((err) => {
  console.error("[e2e] FAILED:", err);
  process.exit(1);
});
