export function scan(text){const rules=[[/\b(urgent|immediately|within \d+ hours?|act now|तुरंत)\b/i,'Pressure to act quickly'],[/\b(otp|password|pin|cvv|seed phrase)\b/i,'Sensitive credential mentioned'],[/\b(blocked|suspended|arrest|penalty)\b/i,'Threat or fear language'],[/\b(lottery|prize|guaranteed return|free money|processing fee)\b/i,'Reward or advance-fee language'],[/\b(kyc|verify your account|remote access|screen sharing)\b/i,'Identity or access request']];let flags=rules.filter(([r])=>r.test(text)).map(([,s])=>s);for(const match of text.matchAll(/(?:https?:\/\/|www\.)[^\s<>"']+/gi)){try{const u=new URL(match[0].startsWith('www.')?'https://'+match[0]:match[0]);if(u.protocol==='http:')flags.push('Unencrypted HTTP link');if(u.username||u.password)flags.push('URL contains misleading user information');if(/xn--|^\d+\.\d+\.\d+\.\d+$/.test(u.hostname))flags.push('Unusual domain representation');if(/^(bit\.ly|tinyurl\.com|t\.co)$/.test(u.hostname))flags.push('Shortened link hides destination');flags.push('Destination not independently verified: '+u.hostname)}catch{flags.push('Malformed URL')}}return [...new Set(flags)]}
export function redact(s){return s.replace(/\b(OTP|PIN|CVV|verification code|passcode)(\s*(?:is|:|=)?\s*)\d{3,8}\b/gi,'$1$2[hidden]').replace(/\b[A-Z]{5}\d{4}[A-Z]\b/gi,'[PAN-like ID]').replace(/\b\d{4}[ -]?\d{4}[ -]?\d{4}\b/g,'[12-digit ID]').replace(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi,'[email]').replace(/(?:\+91[ -]?)?\b[6-9]\d{9}\b/g,'[phone]').replace(/\b(?:\d[ -]?){13,19}\b/g,'[long number]')}
export function password(s){return {length:s.length, rating:s.length<8||/password|qwerty|123456|letmein/i.test(s)?'Weak':s.length<15?'Needs improvement':'Longer — not proof of strength', advice:[...(s.length<15?['Use at least 15 characters.']:[]),...(/password|qwerty|123456|letmein/i.test(s)?['Avoid common predictable patterns.']:[]),...(/^(.)(\1)+$/.test(s)?['Avoid repeated characters.']:[]),'Use a unique password or passphrase for each account; enable MFA.']}}
export function upi(s){const u=new URL(s);if(u.protocol!=='upi:'||u.hostname!=='pay')throw Error('Not a UPI URI');return {recipient:u.searchParams.get('pa')||'Not supplied',name:u.searchParams.get('pn')||'Not supplied',amount:u.searchParams.get('am')||'Not supplied'}}

export function fileScreen(name,bytes){
 const b=bytes; const flags=[]; const lower=name.toLowerCase();
 const pe=b[0]===77&&b[1]===90; const pdf=String.fromCharCode(...b.slice(0,5))==='%PDF-';
 const png=b[0]===137&&b[1]===80&&b[2]===78&&b[3]===71;
 const kind=pe?'MZ executable header':pdf?'PDF header':png?'PNG header':'Unknown or unsupported format';
 if(/\.(exe|scr|bat|cmd|ps1|vbs|js|msi|lnk|hta|dll)$/i.test(name))flags.push('Executable or script extension');
 if(/\.(pdf|jpg|png|docx|txt|xlsx)\.(exe|scr|bat|cmd|js|vbs|lnk|ps1)$/i.test(name))flags.push('Disguised double extension');
 if(pe&&!/\.(exe|dll|scr|sys)$/i.test(name))flags.push('Executable header conflicts with extension');
 if((lower.endsWith('.pdf')&&!pdf)||(lower.endsWith('.png')&&!png))flags.push('Expected file header not found');
 const sample=new TextDecoder().decode(b.slice(0,1024*1024));
 if(sample.includes('EICAR-STANDARD-ANTIVIRUS-TEST-FILE'))flags.push('Antivirus test marker detected (not actual malware)');
 if(/powershell.{0,80}-(?:enc|encodedcommand)|WScript\.Shell|AutoOpen|eval\s*\(/i.test(sample))flags.push('Potentially risky script pattern in first 1 MiB');
 return {kind,flags};
}
