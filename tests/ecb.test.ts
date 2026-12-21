import test from "node:test"
import assert from "node:assert/strict"
import { parseEcb } from "../lib/market/ecb.ts"
const row = (date: string, rate: string) => `<Cube time='${date}'><Cube currency='USD' rate='${rate}'/></Cube>`
test("sort and parse publisher observations", () => {
  assert.deepEqual(parseEcb(row("2026-12-18","1.0704")+row("2026-12-11","1.0820")), [
    {date:"2026-12-11",usdPerEur:1.082}, {date:"2026-12-18",usdPerEur:1.0704}])
})
test("reject duplicates, malformed and empty data", () => {
  for (const xml of ["", row("2026-12-11","1")+row("2026-12-11","2"),
    row("2026-12-11","0")+row("2026-12-18","2"), "<!DOCTYPE x>"+row("2026-12-11","1")])
    assert.throws(() => parseEcb(xml))
})
