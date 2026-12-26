export const MAX_BYTES=2*1024*1024;
export const SAMPLE_TEXT="DeltaAlpha public beta sample evidence\nTask: verify a sample report\nStatus: sample only\n";
export const SAMPLE_DIGEST="65f61694ab78375f71ab82607ffd451887492150b46d9930753f31a634f33b79";
export async function compareBytes(bytes,expected,subtle=globalThis.crypto?.subtle){
 if(!(bytes instanceof Uint8Array)||bytes.byteLength>MAX_BYTES) throw new Error("Choose a file no larger than 2 MiB.");
 if(typeof expected!=="string"||!/^[a-fA-F0-9]{64}$/.test(expected.trim())) throw new Error("Enter a 64-character SHA-256 digest.");
 if(!subtle) throw new Error("Secure browser cryptography is unavailable.");
 const hash=new Uint8Array(await subtle.digest("SHA-256",bytes));
 const actual=Array.from(hash,b=>b.toString(16).padStart(2,"0")).join("");
 return { match: actual===expected.trim().toLowerCase(), actual };
}