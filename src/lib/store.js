import { useEffect, useState } from "react";

export const BRAND = "Dremo Boutique";

export const CATEGORIES = [
  { id: "new", name: "New Arrivals", note: "Added this week", tone: "bg-pink", count: "Items to be added" },
  { id: "women", name: "Women's Fashion", note: "Everyday wear", tone: "bg-lilac", count: "Items to be added" },
  { id: "men", name: "Men's Fashion", note: "Clean essentials", tone: "bg-sky", count: "Items to be added" },
  { id: "accessories", name: "Accessories", note: "Finishing touches", tone: "bg-teal", count: "Items to be added" },
  { id: "footwear", name: "Footwear", note: "Step out in style", tone: "bg-orange", count: "Items to be added" },
];

export const PRODUCTS = [
  { id: 1, name: "Placeholder Linen Shirt", desc: "A relaxed everyday shirt. Replace with your own description.", shape: "rounded-[48%_52%_40%_60%]", color: "bg-lilac", category: "Women's Fashion" },
  { id: 2, name: "Placeholder Wide Trousers", desc: "Tailored lines with an easy drape. Edit this copy.", shape: "rounded-[60%_40%_55%_45%]", color: "bg-sky", category: "Men's Fashion" },
  { id: 3, name: "Placeholder Knit Top", desc: "Soft texture for layering through the seasons.", shape: "rounded-full", color: "bg-pink", category: "Women's Fashion" },
  { id: 4, name: "Placeholder Leather Tote", desc: "A structured carry-all for daily errands.", shape: "rounded-3xl", color: "bg-teal", category: "Accessories" },
  { id: 5, name: "Placeholder Canvas Sneaker", desc: "Clean silhouette, built for walking.", shape: "rounded-[40%_60%_60%_40%]", color: "bg-orange", category: "Footwear" },
  { id: 6, name: "Placeholder Overshirt", desc: "A light outer layer for cooler evenings.", shape: "rounded-[55%_45%_50%_50%]", color: "bg-sky", category: "Men's Fashion" },
  { id: 7, name: "Placeholder Silk Scarf", desc: "A small piece that changes the whole outfit.", shape: "rounded-[30%_70%_70%_30%]", color: "bg-lilac", category: "Accessories" },
  { id: 8, name: "Placeholder Midi Skirt", desc: "Movement and comfort in one easy piece.", shape: "rounded-[50%_50%_30%_70%]", color: "bg-pink", category: "Women's Fashion" },
];

export function useLocalState(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? initial : JSON.parse(raw);
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage full or unavailable: keep working in memory */
    }
  }, [key, value]);
  return [value, setValue];
}

export const reduceSpring = { type: "spring", stiffness: 420, damping: 34, mass: 0.8 };
export const softSpring = { type: "spring", stiffness: 260, damping: 30 };
