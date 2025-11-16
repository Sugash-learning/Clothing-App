// src/data/products.js
import heroTee from "../assets/hero-tee.jpg";

export const products = [
  {
    id: 1,
    name: "Midnight Orbit Tee",
    price: 1499,
    tag: "Oversized",
    image: heroTee,
    description: "Heavyweight black tee with back print inspired by deep-space streetwear.",
    colors: ["Black"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 2,
    name: "Neon Voyager Tee",
    price: 1299,
    tag: "Graphic",
    image: heroTee,
    description: "Neon green line-art astronaut, soft cotton, relaxed fit.",
    colors: ["Black", "Charcoal"],
    sizes: ["M", "L", "XL"],
  },
  {
    id: 3,
    name: "Gravity Drop Tee",
    price: 999,
    tag: "Basic",
    image: heroTee,
    description: "Clean minimal tee with subtle sleeve print.",
    colors: ["Black", "White"],
    sizes: ["S", "M", "L"],
  },
  {
    id: 4,
    name: "Cosmic Core Tee",
    price: 1799,
    tag: "Limited",
    image: heroTee,
    description: "Premium 240 GSM tee with glow-in-the-dark back graphic.",
    colors: ["Black"],
    sizes: ["M", "L"],
  },
];
