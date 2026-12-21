import test from "node:test"
import assert from "node:assert/strict"
import { parseMarket, parseTreasury } from "../lib/market/venues.ts"
test("reject venue errors and missing books", ()=>{
  assert.throws(()=>parseMarket("BTC/USD",{error:["error"]},{}))
  assert.throws(()=>parseMarket("BTC/USD",{result:{}},{result:{}}))
})
test("parse order book and reject crossed quotes", ()=>{
  const key="XXBTZUSD"
  const ticker={result:{[key]:{a:["11"],b:["10"],c:["10.5"]}}}
  const depth={result:{[key]:{asks:[["11","1",123]],bids:[["10","2",123]]}}}
  assert.equal(parseMarket("BTC/USD",ticker,depth).last,10.5)
  ticker.result[key].b=["12"]
  assert.throws(()=>parseMarket("BTC/USD",ticker,depth))
})
test("parse Treasury yields", ()=>{
  const xml="<m:properties><d:NEW_DATE>2026-12-18T00:00:00</d:NEW_DATE><d:BC_2YEAR>4.81</d:BC_2YEAR><d:BC_10YEAR>4.98</d:BC_10YEAR></m:properties>"
  assert.deepEqual(parseTreasury(xml),{date:"2026-12-18",year2:4.81,year10:4.98})
  assert.throws(()=>parseTreasury("<!DOCTYPE x>"))
})

test("bid and ask follow the same depth snapshot, including when the ticker differs",()=>{
  const ticker={result:{XXBTZUSD:{a:["12"],b:["9"],c:["10"]}}}
  const book={asks:[["11","1",123]],bids:[["10","2",123]]}
  const parse=()=>parseMarket("BTC/USD",ticker,{result:{XXBTZUSD:book}})
  assert.deepEqual([parse().bid,parse().ask],[10,11])
  book.bids.push(["10.5","1",123])
  assert.throws(parse)
  book.bids=[["12","1",123]]
  assert.throws(parse)
})
