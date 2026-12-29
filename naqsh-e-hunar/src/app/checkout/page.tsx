"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { money } from "@/components/products";

export default function CheckoutPage() {
  const { items, subtotal } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");

  const submitOrder = () => {
    if (!items.length) return;
    if (!name.trim() || !phone.trim() || !address.trim() || !city.trim()) {
      alert("Please fill in your name, phone, address, and city.");
      return;
    }
    const orderLines = items.map(({ product, quantity }) =>
      `${product.name} x ${quantity} — ${money(product.price * quantity)}`
    ).join("\n");
    const message = `Hello Naqsh-e-Hunar! I would like to place a Cash on Delivery order.\n\n${orderLines}\n\nSubtotal: ${money(subtotal)}\n\nCustomer: ${name}\nPhone: ${phone}\nAddress: ${address}\nCity: ${city}\n\nPlease confirm my order and delivery details.`;
    window.open(`https://wa.me/923001234567?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  if (!items.length) {
    return <main><section className="page-hero"><p className="eyebrow">CHECKOUT</p><h1>Complete Your Order</h1></section><section className="section container text-center"><p>Your shopping bag is empty.</p><Link href="/shop" className="btn mt-6">EXPLORE THE SHOP</Link></section></main>;
  }

  return (
    <main>
      <section className="page-hero"><p className="eyebrow">A FEW DETAILS</p><h1>Checkout</h1><p>Share your delivery details to place your COD order via WhatsApp.</p></section>
      <section className="section container grid gap-8 md:grid-cols-[1fr_360px]">
        <div className="border border-[#e8e2d9] bg-white p-6 md:p-8">
          <h2 className="serif text-2xl text-[#4A0711]">Delivery Information</h2>
          <div className="mt-6 grid gap-5">
            <label className="text-xs tracking-widest text-[#4A0711]">FULL NAME<input value={name} onChange={e=>setName(e.target.value)} className="mt-2 w-full border border-[#e5ded4] bg-[#faf9f6] px-4 py-3 text-sm tracking-normal outline-none focus:border-[#A18455]" placeholder="Your name" /></label>
            <label className="text-xs tracking-widest text-[#4A0711]">PHONE NUMBER<input value={phone} onChange={e=>setPhone(e.target.value)} className="mt-2 w-full border border-[#e5ded4] bg-[#faf9f6] px-4 py-3 text-sm tracking-normal outline-none focus:border-[#A18455]" placeholder="03XX XXXXXXX" type="tel" /></label>
            <label className="text-xs tracking-widest text-[#4A0711]">DELIVERY ADDRESS<textarea value={address} onChange={e=>setAddress(e.target.value)} className="mt-2 w-full border border-[#e5ded4] bg-[#faf9f6] px-4 py-3 text-sm tracking-normal outline-none focus:border-[#A18455]" rows={3} placeholder="House, street, area" /></label>
            <label className="text-xs tracking-widest text-[#4A0711]">CITY<input value={city} onChange={e=>setCity(e.target.value)} className="mt-2 w-full border border-[#e5ded4] bg-[#faf9f6] px-4 py-3 text-sm tracking-normal outline-none focus:border-[#A18455]" placeholder="Your city" /></label>
          </div>
        </div>
        <aside className="h-fit border border-[#e8e2d9] bg-white p-6">
          <p className="eyebrow">ORDER SUMMARY</p>
          <div className="mt-5 space-y-4">{items.map(line=><div key={line.product.id} className="flex justify-between gap-4 text-sm"><span>{line.product.name} × {line.quantity}</span><strong>{money(line.product.price*line.quantity)}</strong></div>)}</div>
          <div className="mt-5 border-t border-[#e5ded4] pt-5 flex justify-between"><span>Subtotal</span><strong className="text-[#4A0711]">{money(subtotal)}</strong></div>
          <p className="mt-4 text-xs leading-6 text-[#77736e]">Payment method: Cash on Delivery. Shipping charges and availability will be confirmed by WhatsApp.</p>
          <button onClick={submitOrder} className="btn mt-6 w-full">PLACE COD ORDER VIA WHATSAPP</button>
          <Link href="/cart" className="mt-4 block text-center text-xs tracking-widest text-[#A18455]">BACK TO BAG</Link>
        </aside>
      </section>
    </main>
  );
}
