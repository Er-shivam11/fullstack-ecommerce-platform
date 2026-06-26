import React, { useState, useEffect } from "react";
import ProductList from "./products/ProductList";

const slides = [
  { src: "/nb.jpg", alt: "Slide 1" },
  { src: "/b1.jpg", alt: "Slide 2" },
  { src: "/b2.jpg", alt: "Slide 3" },
];

const Home = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full">

      {/* ================= TOP TITLE / VALUE PROPOSITION ================= */}
      <div className="max-w-7xl mx-auto px-4 mt-24 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          Smart Shopping Made Simple
        </h1>
        <p className="text-gray-500 mt-2">
          Best prices, fast delivery, and trusted sellers — all in one place.
        </p>
      </div>

      {/* ================= TOP OFFER CARDS ================= */}
      <div className="max-w-7xl mx-auto px-4 mt-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl p-6 shadow">
            <h3 className="text-lg font-bold">Free Delivery</h3>
            <p className="text-sm mt-1">Zero delivery fee on all orders</p>
          </div>

          <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl p-6 shadow">
            <h3 className="text-lg font-bold">Special Voucher</h3>
            <p className="text-sm mt-1">Get ₹200 off with voucher</p>
          </div>

          <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl p-6 shadow">
            <h3 className="text-lg font-bold">Handling Free</h3>
            <p className="text-sm mt-1">No extra packaging charges</p>
          </div>
        </div>
      </div>

      {/* ================= CAROUSEL ================= */}
      <div className="max-w-7xl mx-auto px-4 mt-10 relative">
        <div className="relative h-56 overflow-hidden rounded-lg md:h-96">
          {slides.map((slide, index) => (
            <img
              key={index}
              src={slide.src}
              alt={slide.alt}
              className={`absolute w-full h-full object-cover transition-opacity duration-700 ${
                index === current ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            />
          ))}
        </div>

        {/* Indicators */}
        <div className="absolute z-30 flex space-x-3 bottom-5 left-1/2 -translate-x-1/2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full ${
                index === current ? "bg-white" : "bg-white/60"
              }`}
            />
          ))}
        </div>

        {/* Controls */}
        <button
          className="absolute top-0 left-0 z-30 flex items-center justify-center h-full px-4"
          onClick={prevSlide}
        >
          <span className="w-10 h-10 flex items-center justify-center rounded-full bg-white/30 hover:bg-white/50">
            ❮
          </span>
        </button>
        <button
          className="absolute top-0 right-0 z-30 flex items-center justify-center h-full px-4"
          onClick={nextSlide}
        >
          <span className="w-10 h-10 flex items-center justify-center rounded-full bg-white/30 hover:bg-white/50">
            ❯
          </span>
        </button>
      </div>

      {/* ================= CATEGORY CARDS ================= */}
      <div className="max-w-7xl mx-auto px-4 mt-16">
        <h2 className="text-center text-2xl font-bold mb-8">
          Explore Our Categories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { img: "/2.png", title: "Laptops", desc: "Latest high-performance laptops." },
            { img: "/cl.jpg", title: "Clothing", desc: "Trendy fashion and styles." },
            { img: "/1.png", title: "Accessories", desc: "Tech gadgets & essentials." },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow hover:shadow-lg transition"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-48 object-cover rounded-t-lg"
              />
              <div className="p-4">
                <h3 className="font-semibold text-lg">{item.title}</h3>
                <p className="text-gray-600 text-sm mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= PRODUCT LIST ================= */}
      <div className="max-w-7xl mx-auto px-4 mt-16">
        <h1 className="text-center text-3xl font-bold mb-8">
          Our Products
        </h1>
        <ProductList />
      </div>

    </div>
  );
};

export default Home;
