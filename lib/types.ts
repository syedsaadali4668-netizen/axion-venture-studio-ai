export type User = { id:string; name:string; email:string; password:string; createdAt:string };
export type VentureInput = { idea:string; country:string; budget:string; skills:string; audience:string };
export type Scores = { market:number; competition:number; monetization:number; scalability:number; execution:number; overall:number };
export type Venture = { id:string; userId:string; title:string; input:VentureInput; report:string; scores:Scores; createdAt:string; updatedAt:string };
export type DB = { users:User[]; ventures:Venture[]; session?: { userId:string } | null };
