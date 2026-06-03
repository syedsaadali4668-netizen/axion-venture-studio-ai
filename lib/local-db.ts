"use client";
import { DB, User, Venture } from "./types";
const KEY = "axion_venture_studio_db_v1";
const seed: DB = { users: [], ventures: [], session: null };
export function readDB(): DB { if (typeof window === "undefined") return seed; try { return JSON.parse(localStorage.getItem(KEY) || JSON.stringify(seed)); } catch { return seed; } }
export function writeDB(db: DB) { localStorage.setItem(KEY, JSON.stringify(db)); window.dispatchEvent(new Event("axion-db-change")); }
export function uid(prefix="id") { return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2,9)}`; }
export function signup(name:string,email:string,password:string){ const db=readDB(); const exists=db.users.find(u=>u.email.toLowerCase()===email.toLowerCase()); if(exists) throw new Error("An account already exists with this email."); const user:User={id:uid("user"),name,email,password,createdAt:new Date().toISOString()}; db.users.push(user); db.session={userId:user.id}; writeDB(db); return user; }
export function login(email:string,password:string){ const db=readDB(); const user=db.users.find(u=>u.email.toLowerCase()===email.toLowerCase() && u.password===password); if(!user) throw new Error("Invalid email or password."); db.session={userId:user.id}; writeDB(db); return user; }
export function logout(){ const db=readDB(); db.session=null; writeDB(db); }
export function currentUser(){ const db=readDB(); return db.users.find(u=>u.id===db.session?.userId) || null; }
export function userVentures(userId:string){ return readDB().ventures.filter(v=>v.userId===userId).sort((a,b)=>+new Date(b.createdAt)-+new Date(a.createdAt)); }
export function saveVenture(v:Venture){ const db=readDB(); const i=db.ventures.findIndex(x=>x.id===v.id); if(i>=0) db.ventures[i]=v; else db.ventures.push(v); writeDB(db); }
export function deleteVenture(id:string){ const db=readDB(); db.ventures=db.ventures.filter(v=>v.id!==id); writeDB(db); }
