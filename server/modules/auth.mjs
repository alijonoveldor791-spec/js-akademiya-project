import {randomBytes,scryptSync,timingSafeEqual,createHash} from 'node:crypto';

export function hashPassword(password){const salt=randomBytes(16).toString('hex');return {salt,hash:scryptSync(password,salt,64).toString('hex')};}
export function verifyPassword(password,account){const salt=account?.salt||'00'.repeat(16),expected=Buffer.from(account?.hash||'00'.repeat(64),'hex'),actual=scryptSync(String(password||'').slice(0,256),salt,64);return Boolean(account?.hash)&&expected.length===actual.length&&timingSafeEqual(actual,expected);}
export function constantTimeTextEqual(left,right){const a=createHash('sha256').update(String(left)).digest(),b=createHash('sha256').update(String(right)).digest();return timingSafeEqual(a,b);}
export function createAttemptLimiter({windowMs=15*60*1000,maximum=5,clientIP}={}){
 const attempts=new Map();
 return {check(req,key){const now=Date.now(),id=`${clientIP(req)}:${String(key).toLowerCase()}`;for(const [name,value] of attempts)if(value.until<=now)attempts.delete(name);let entry=attempts.get(id);if(!entry){entry={count:0,until:now+windowMs};attempts.set(id,entry);}if(entry.count>=maximum)return null;return {fail(){entry.count++;},reset(){attempts.delete(id);}};},attempts};
}
