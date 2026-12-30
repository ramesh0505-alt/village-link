import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { hashPassword, verifyPassword, signSessionToken, verifySessionToken } = require("../auth.js");
const { createApp } = require("../server.js");

const TEST_SECRET = "test-session-secret-0123456789abcdef";

function createMockDb(adminRow) {
  const calls = [];
  return {
    calls,
    query(sql, params, cb) {
      if (typeof params === "function") {
        cb = params;
        params = [];
      }
      calls.push({ sql, params });
      if (sql.startsWith("INSERT INTO complaints")) {
        return cb(null, { insertId: 42 });
      }
      if (sql.startsWith("SELECT * FROM complaints")) {
        return cb(null, [{ id: 42, name: "Resident", subject: "Streetlight", status: "Pending" }]);
      }
      if (sql.startsWith("SELECT id, username, password_hash FROM admins")) {
        return cb(null, params[0] === adminRow.username ? [adminRow] : []);
      }
      if (sql.includes("FORCE_DB_ERROR")) {
        return cb(new Error("SENSITIVE_SQL_DETAILS"));
      }
      return cb(null, []);
    }
  };
}

describe("VillageLink auth helpers (scrypt + HMAC sessions)", () => {
  it("hashes passwords with unique random salt and verifies accurately", () => {
    const h1 = hashPassword("StrongPass!123");
    const h2 = hashPassword("StrongPass!123");
    assert.notEqual(h1, h2);
    assert.equal(verifyPassword("StrongPass!123", h1), true);
    assert.equal(verifyPassword("WrongPass!123", h1), false);
    assert.equal(verifyPassword("StrongPass!123", "plaintext-legacy"), false);
  });

  it("rejects short passwords", () => {
    assert.throws(() => hashPassword("12345"));
  });

  it("signs, verifies, and rejects tampered/expired session tokens", () => {
    const token = signSessionToken({ sub: 1, role: "admin", exp: Date.now() + 60_000 }, TEST_SECRET);
    assert.equal(verifySessionToken(token, TEST_SECRET).role, "admin");
    assert.equal(verifySessionToken(token + "x", TEST_SECRET), null);
    const expired = signSessionToken({ sub: 1, role: "admin", exp: Date.now() - 1000 }, TEST_SECRET);
    assert.equal(verifySessionToken(expired, TEST_SECRET), null);
  });
});

describe("VillageLink HTTP API (isolated mock DB, zero MySQL required)", () => {
  const adminHash = hashPassword("AdminTestPass!99");
  const mockDb = createMockDb({ id: 7, username: "admin", password_hash: adminHash });
  const app = createApp(mockDb, { sessionSecret: TEST_SECRET });
  let server;
  before(() => new Promise((resolve) => {
    server = app.listen(0, "127.0.0.1", resolve);
  }));
  const baseUrl = () => `http://127.0.0.1:${server.address().port}`;

  after(() => server.close());

  it("GET /api/health returns 200", async () => {
    const res = await fetch(`${baseUrl()}/api/health`);
    assert.equal(res.status, 200);
    assert.equal(await res.text(), "VillageLink Server is Working!");
  });

  it("POST /api/complaints rejects missing required fields with 400", async () => {
    const res = await fetch(`${baseUrl()}/api/complaints`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject: "Only subject" })
    });
    assert.equal(res.status, 400);
  });

  it("POST /api/complaints inserts real schema columns (name, phone, subject, description, status)", async () => {
    mockDb.calls.length = 0;
    const res = await fetch(`${baseUrl()}/api/complaints`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Test Resident",
        phone: "9000000000",
        subject: "Broken streetlight",
        description: "Lamp near main junction is off."
      })
    });
    assert.equal(res.status, 201);
    const call = mockDb.calls[0];
    assert.ok(call.sql.includes("INSERT INTO complaints (name, phone, subject, description, status)"));
    assert.equal(call.sql.includes("user_id"), false);
    assert.deepEqual(call.params, ["Test Resident", "9000000000", "Broken streetlight", "Lamp near main junction is off.", "Pending"]);
  });

  it("GET /api/complaints blocks unauthenticated callers with 401", async () => {
    const res = await fetch(`${baseUrl()}/api/complaints`);
    assert.equal(res.status, 401);
  });

  it("POST /api/login rejects wrong password and accepts valid scrypt password", async () => {
    const bad = await fetch(`${baseUrl()}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: "admin", password: "wrong" })
    });
    assert.equal(bad.status, 401);

    const ok = await fetch(`${baseUrl()}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: "admin", password: "AdminTestPass!99" })
    });
    assert.equal(ok.status, 200);
    const data = await ok.json();
    assert.equal(data.success, true);
    assert.equal(typeof data.token, "string");

    const list = await fetch(`${baseUrl()}/api/complaints`, {
      headers: { Authorization: `Bearer ${data.token}` }
    });
    assert.equal(list.status, 200);
    const rows = await list.json();
    assert.equal(rows.length, 1);
  });
});
