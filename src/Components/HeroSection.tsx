"use client";
import { Leaf, ShoppingBasket, Smartphone, Truck } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import React, { useEffect, useState } from "react";

function HeroSection() {
  const slides = [
    {
      id: 1,
      icon: (
        <Leaf className="w-20 h-20 sm:w-28 sm:h-28 text-green-400 drop-shadow-lg" />
      ),
      title: "Fresh Organic Groceries 🥦",
      subtitle:
        "Farm-fresh fruits, vegetables, and daily essentials delivery to you.",
      btnText: "Shop Now",
      bg: "https://plus.unsplash.com/premium_photo-1663012860167-220d9d9c8aca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzN8fEZSRVNIJTIwT1JHQU5JQyUyMEdST0NFUll8ZW58MHx8MHx8fDA%3D",
    },
    {
      id: 2,
      icon: (
        <Truck className="w-20 h-20 sm:w-28 sm:h-28 text-yellow-400 drop-shadow-lg" />
      ),
      title: "Fast and Reliable Delivery 🚚",
      subtitle: "We ensure your groceries reach your doorstep in no time.",
      btnText: "Order Now",
      bg: "https://images.unsplash.com/photo-1683553170878-049f180627b0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fEZBU1QlMjBHUk9DRVJZJTIwREVMSVZFUll8ZW58MHx8MHx8fDA%3D",
    },
    {
      id: 3,
      icon: (
        <Smartphone className="w-20 h-20 sm:w-28 sm:h-28 text-blue-400 drop-shadow-lg" />
      ),
      title: "Shop AnyTime , AnyWhere 📱",
      subtitle: "Easy and seamless online grocery shopping experience.",
      btnText: "Get Started",
      bg: "https://plus.unsplash.com/premium_photo-1663091378026-7bee6e1c7247?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzQxfHxGUkVTSCUyME9SR0FOSUMlMjBHUk9DRVJZfGVufDB8fDB8fHww",
    },
  ];

  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="relative w-[98%] mx-auto mt-32 h-[80vh] rounded-3xl overflow-hidden shadow-2xl">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0"
        >
          <Image
            src={slides[current]?.bg}
            alt={slides[current].title}
            priority
            fill
            sizes="(max-width: 768px) 100vw, 98vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px]" />

          <div className="absolute inset-0 flex items-center justify-center text-center text-white px-6">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-6 justify-center max-w-3xl"
        >
          <div className="bg-white/10 shadow-1 rounded-full backdrop-blur-md p-6">
            {slides[current].icon}
          </div>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight drop-shadow-lg">
            {slides[current].title}
          </h1>
          <p className="text-lg sm:text-xl text-gray-200 max-w-2xl">
            {slides[current].subtitle}
          </p>

          <motion.button
         
          whileTap={{scale:0.96}}
           className="mt-4 bg-white text-green-700 hover:bg-green-100 flex items-center gap-2 px-8 py-3 rounded-full shadow-lg transition-all duration-300 font-semibold cursor-pointer">
            <ShoppingBasket />
            {slides[current].btnText}
          </motion.button>
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
      {slides.map((_,index)=>(
        <button key={index} className={`w-3 h-3 rounded-full transition-all ${index === current ? "bg-white w-6" : "bg-white/50"}`}/>
      ))}
      </div>
        </motion.div>
      </AnimatePresence>

      
    </div>
  );
}

export default HeroSection;
