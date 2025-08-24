"use client";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition ${
        scrolled ? "bg-white shadow" : "bg-transparent"
      }`}
    >
      <nav className="flex justify-between items-center px-6 md:px-20 py-4">
        {/* <div className="w-5 h-5"> */}

        <Image
          src="/taqniyoon.png" // ✅ local file in /public/mockups/
          alt="Panel mockup"
          width={60}
          height={60}
        //   className="object-cover"
          />
          {/* </div> */}
        <ul className="flex space-x-6 font-medium">
          {["About", "Services", "Projects", "Contact"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="hover:text-brand-blue transition"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
