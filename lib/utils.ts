export function cn(...c:(string|false|undefined|null)[]){return c.filter(Boolean).join(" ")}
export function titleFromIdea(idea:string){ return idea.trim().split(/\s+/).slice(0,7).join(" ") || "Untitled Venture" }
export function scoreFromText(text:string, salt:number){ let n=salt; for(let i=0;i<text.length;i++) n=(n*31+text.charCodeAt(i))%9973; return 62+(n%34); }
export function copyText(text:string){ navigator.clipboard?.writeText(text); }
