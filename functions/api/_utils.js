const enc = new TextEncoder();
function b64(bytes){let s='';for(const b of bytes)s+=String.fromCharCode(b);return btoa(s).replace(/=/g,'').replace(/\\+/g,'-').replace(/\\//g,'_')}
function unb64(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return Uint8Array.from(atob(s),c=>c.charCodeAt(0))}
async function sign(value,secret){const key=await crypto.subtle.importKey('raw',enc.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);return b64(new Uint8Array(await crypto.subtle.sign('HMAC',key,enc.encode(value))))}
export async function makeToken(secret){const payload=b64(enc.encode(JSON.stringify({role:'admin',exp:Date.now()+12*60*60*1000})));return payload+'.'+await sign(payload,secret)}
export async function isAdmin(request,env){try{const h=request.headers.get('Authorization')||'';const token=h.startsWith('Bearer ')?h.slice(7):'';const [payload,sig]=token.split('.');if(!payload||!sig||!env.SESSION_SECRET)return false;const expected=await sign(payload,env.SESSION_SECRET);if(expected!==sig)return false;const data=JSON.parse(new TextDecoder().decode(unb64(payload)));return data.role==='admin'&&data.exp>Date.now()}catch{return false}}
export function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}})}
export function slug(){return crypto.randomUUID()}
