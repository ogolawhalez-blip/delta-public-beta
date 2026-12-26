import {MAX_BYTES,SAMPLE_TEXT,SAMPLE_DIGEST,compareBytes} from "./evidence-check-core.mjs";
const el=id=>document.getElementById(id);
const file=el("file"), expected=el("expected"), result=el("result");
let revision=0;
el("sample").textContent=SAMPLE_TEXT;
function clearResult(){ revision++; result.hidden=true; el("verify").disabled=false; }
function show(status,title,detail,actual=""){result.dataset.status=status;el("verdict").textContent=title;el("details").textContent=detail;el("actual").textContent=actual?"Computed SHA-256: "+actual:"";result.hidden=false;}
async function run(bytes,digest,rev){try{const r=await compareBytes(bytes,digest);if(rev!==revision)return;show(r.match?"match":"mismatch",r.match?"DIGEST MATCH":"DIGEST MISMATCH",r.match?"The exact bytes match the supplied digest. Verify the source of that digest separately.":"The bytes do not match the supplied digest. Do not treat the file as unchanged.",r.actual);}catch(e){if(rev===revision)show("error","Unable to verify",e.message);}}
file.addEventListener("change",()=>{clearResult();el("selected").textContent=file.files[0]?file.files[0].name+" · "+file.files[0].size+" bytes":"No file selected.";});
expected.addEventListener("input",clearResult);
el("clear").addEventListener("click",()=>{clearResult();file.value="";expected.value="";el("selected").textContent="No file selected.";});
el("verify").addEventListener("click",async()=>{const rev=++revision;result.hidden=true;const chosen=file.files[0];if(!chosen){show("error","Choose a file","No evidence file selected.");return;}if(chosen.size>MAX_BYTES){show("error","File too large","Choose a file no larger than 2 MiB.");return;}const digest=expected.value;el("verify").disabled=true;try{await run(new Uint8Array(await chosen.arrayBuffer()),digest,rev);}catch{if(rev===revision)show("error","Unable to read file","Select the file again.");}finally{if(rev===revision)el("verify").disabled=false;}});
function sample(altered){clearResult();const rev=revision;const bytes=new TextEncoder().encode(altered?SAMPLE_TEXT.replace("sample only","sample changed"):SAMPLE_TEXT);el("sample").textContent=new TextDecoder().decode(bytes);void run(bytes,SAMPLE_DIGEST,rev);}
el("sample-original").addEventListener("click",()=>sample(false));
el("sample-tampered").addEventListener("click",()=>sample(true));