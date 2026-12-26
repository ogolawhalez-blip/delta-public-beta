const MAX_BODY_BYTES=8192;
export async function boundedCredentials(req:Request):Promise<{status:number; body:Record<string,unknown>|null}>{
 const media=req.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
 if(media!=="application/json")return{status:415,body:null};
 const length=req.headers.get("content-length");
 if(length!==null){if(!/^\d+$/.test(length))return{status:400,body:null};const n=Number(length);if(!Number.isSafeInteger(n)||n>MAX_BODY_BYTES)return{status:413,body:null};}
 if(!req.body)return{status:400,body:null};
 const reader=req.body.getReader(), decoder=new TextDecoder("utf-8",{fatal:true});
 let size=0,text="";
 try{
  while(true){const chunk=await reader.read();if(chunk.done)break;size+=chunk.value.length;
   if(size>MAX_BODY_BYTES){await reader.cancel().catch(()=>{});return{status:413,body:null};}
   text+=decoder.decode(chunk.value,{stream:true});
  }
  text+=decoder.decode();
  if(length!==null&&size!==Number(length))return{status:400,body:null};
  const value:unknown=JSON.parse(text);
  return value!==null&&typeof value==="object"&&!Array.isArray(value)?{status:200,body:value as Record<string,unknown>}:{status:400,body:null};
 }catch{await reader.cancel().catch(()=>{});return{status:400,body:null};}
}
