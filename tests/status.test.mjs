import test from "node:test";
import assert from "node:assert/strict";
import { GET, HEAD, dynamic } from "../app/api/status/route.ts";

test("public status is dynamic", () => assert.equal(dynamic, "force-dynamic"));
for (const [method, handler] of Object.entries({ GET, HEAD })) {
  test(method + " empty status denial", async () => {
    const response = await handler();
    assert.equal(response.status, 404);
    assert.equal(response.body, null);
    for (const header of ["cache-control","cdn-cache-control","vercel-cdn-cache-control"]) {
      assert.match(response.headers.get(header), /\bno-store\b/);
    }
  });
}
