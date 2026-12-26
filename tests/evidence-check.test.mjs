import test from "node:test";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {compareBytes,SAMPLE_TEXT,SAMPLE_DIGEST,MAX_BYTES} from "../public/evidence-check-core.mjs";
const bytes=new TextEncoder().encode(SAMPLE_TEXT);
test("fixed sample digest agrees independently with Node crypto",()=>assert.equal(createHash("sha256").update(bytes).digest("hex"),SAMPLE_DIGEST));
test("original matches",async()=>assert.equal((await compareBytes(bytes,SAMPLE_DIGEST)).match,true));
test("changed byte rejected",async()=>{const changed=bytes.slice();changed[0]^=1;assert.equal((await compareBytes(changed,SAMPLE_DIGEST)).match,false)});
test("binary exact hash and uppercase expected value",async()=>{const data=Uint8Array.of(0,255,128,2);assert.equal((await compareBytes(data,createHash("sha256").update(data).digest("hex").toUpperCase())).match,true)});
test("malformed digest rejected",async()=>{for(const s of ["","0".repeat(63),"z".repeat(64)])await assert.rejects(compareBytes(bytes,s))});
test("size limit enforced before digest",async()=>await assert.rejects(compareBytes(new Uint8Array(MAX_BYTES+1),SAMPLE_DIGEST)));
test("missing crypto fails closed",async()=>await assert.rejects(compareBytes(bytes,SAMPLE_DIGEST,null)));
import {readFile} from "node:fs/promises";
test("standalone HTML has restricted CSP and no third-party scripts",async()=>{
 const html=await readFile(new URL("../public/evidence-check.html",import.meta.url),"utf8");
 assert.match(html,/connect-src 'none'/);assert.match(html,/form-action 'none'/);
 assert.deepEqual([...html.matchAll(/<script[^>]*src="([^"]+)"/g)].map(m=>m[1]),["/evidence-check-app.mjs"]);
});
test("same actual product source links to standalone checker",async()=>{
 for(const path of ["../app/page.tsx","../app/deltaalpha/page.tsx"]){
 const source=await readFile(new URL(path,import.meta.url),"utf8");assert.match(source,/href="\/evidence-check.html"/);
 }
});
