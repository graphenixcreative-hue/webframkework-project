"use client";
import { createContext,useContext,useEffect,useState } from "react";
type WishlistContextValue={ids:string[];toggle:(id:string)=>void;has:(id:string)=>boolean};
const Context=createContext<WishlistContextValue|null>(null);
export function WishlistProvider({children}:{children:React.ReactNode}){const[ids,setIds]=useState<string[]>([]);const[ready,setReady]=useState(false);useEffect(()=>{try{const v=localStorage.getItem("nh-wishlist");if(v)setIds(JSON.parse(v));}catch{}setReady(true);},[]);useEffect(()=>{if(ready)localStorage.setItem("nh-wishlist",JSON.stringify(ids));},[ids,ready]);const toggle=(id:string)=>setIds(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);return <Context.Provider value={{ids,toggle,has:(id)=>ids.includes(id)}}>{children}</Context.Provider>}
export function useWishlist(){const v=useContext(Context);if(!v)throw new Error("useWishlist must be used inside WishlistProvider");return v;}
