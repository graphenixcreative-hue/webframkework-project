"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "./products";
type CartLine = { product: Product; quantity: number };
type CartContextValue = { items: CartLine[]; cartCount: number; subtotal: number; addToCart: (product:Product)=>void; removeFromCart:(id:string)=>void; setQuantity:(id:string,quantity:number)=>void; clearCart:()=>void };
const CartContext = createContext<CartContextValue | null>(null);
export function CartProvider({children}:{children:React.ReactNode}) {
 const [items,setItems]=useState<CartLine[]>([]); const [ready,setReady]=useState(false);
 useEffect(()=>{try{const saved=localStorage.getItem("nh-cart");if(saved)setItems(JSON.parse(saved));}catch{}setReady(true);},[]);
 useEffect(()=>{if(ready)localStorage.setItem("nh-cart",JSON.stringify(items));},[items,ready]);
 const addToCart=(product:Product)=>setItems(old=>{const found=old.find(x=>x.product.id===product.id);if(found)return old.map(x=>x.product.id===product.id?{...x,quantity:Math.min(10,x.quantity+1)}:x);return [...old,{product,quantity:1}];});
 const removeFromCart=(id:string)=>setItems(old=>old.filter(x=>x.product.id!==id));
 const setQuantity=(id:string,quantity:number)=>setItems(old=>old.map(x=>x.product.id===id?{...x,quantity:Math.max(1,Math.min(10,quantity))}:x));
 const clearCart=()=>setItems([]);
 const value=useMemo(()=>({items,cartCount:items.reduce((n,x)=>n+x.quantity,0),subtotal:items.reduce((n,x)=>n+x.product.price*x.quantity,0),addToCart,removeFromCart,setQuantity,clearCart}),[items]);
 return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart(){const value=useContext(CartContext);if(!value)throw new Error("useCart must be used within CartProvider");return value;}
