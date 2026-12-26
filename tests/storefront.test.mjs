import assert from "node:assert/strict";
import test from "node:test";
import {readFileSync,readdirSync} from "node:fs";
const read=p=>readFileSync(p,"utf8");
test("research storefront keeps branding, news and product links",()=>{
  const page=read("app/page.tsx");
  for(const marker of ["Evidence first.","MarketNewsFeed","market-research","product-surface","/evidence-check.html"])assert.ok(page.includes(marker),marker);
  assert.match(read("components/navigation.tsx"),/deltaalpha-whalez-icon/);
});
test("customer pages and published metadata exclude operational descriptions",()=>{
  for(const p of [...readdirSync("app",{recursive:true}).filter(p=>p.endsWith("page.tsx")).map(p=>"app/"+p),"components/footer.tsx","components/navigation.tsx","components/legal/legal-page.tsx","components/auth/auth-card.tsx","public/whalez/public_surface/public_surface_manifest.json","lib/platform-updates.ts","app/layout.tsx"]) {
    assert.doesNotMatch(read(p),/founder|system architecture|intelligence agents|ai core|internal ledger|runplane|secure.shell|private authority|orchestrator/i,p);
  }
});
test("account pages use bounded server handlers and never submit secrets by GET",()=>{
  for(const name of ["verify","signup","login"]) assert.match(read("app/"+name+"/page.tsx"),/MemberForm/);
  assert.match(read("components/auth/member-form.tsx"),/<form method="post"/);
  for(const name of ["signup","verify","resend"]) assert.match(read("app/api/auth/"+name+"/route.ts"),/enroll\(request/);
  const source=read("app/api/auth/_enroll.ts");
  for(const marker of ["publicOrigin(request)","boundedCredentials(request)","acceptTokens(r.data,email)","/auth/verify-email","/auth/resend-verification","/auth/signup"]) assert.ok(source.includes(marker));
});
