"use client"; // Important pour l'utilisation de useEffect
import { useState, useEffect } from "react";
import Link from "next/link";
import "./globals.css";


export default function Navbar(){      
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
    if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

    return(
        <nav
            className={` lg:grid  lg:grid-rows-2  lg:w-screen lg:p-10 lg:space-y-0  
            fixed bg-black/30 backdrop-blur-sm shadow-md z-10 top-0 w-screen flex flex-col   justify-center p-4 transition-all duration-300 
            ${isScrolled ? "h-20 lg:h-24 shadow-sm " : "bg-blue/30 lg:h-36 h-36"}`}
        >
            <Link className="lg:absolute lg:top-4 left-5" href="/" >
                <img
                className={`
                
                active:scale-50  transition-all m-2    duration-300  ${
                    isScrolled ? "h-7" : "h-12"
                }`}
                src="/LogoEps.png"
                alt="logo epsilon house"
                />
            </Link>
            <div className={`lg:gap-x-72 lg:m-14  lg:relative lg:h-20
            flex text-white font-bold   h-20 duration-300
            ${isScrolled? "flex lg:absolute  justify-between lg:top-0 lg:gap-8 place-items-center text-white font-bold w-full lg:h-12 h-20 duration-300" 
                        : " flex-col lg:flex-row  lg:place-items-center pl-3  justify-around w-full"}`}
            >
            <Link className="  w-14 hover:text-blue-500   " href="/">Home</Link>
            <Link href="/logement" className="   w-24 hover:text-blue-500  ">Logements</Link>
            <Link href="/about" className="  w-14 hover:text-blue-500  ">About</Link>
            <Link href="/" id="contact"
            className={` absolute flex place-items-center justify-between  lg:gap-4
            ${isScrolled ?"lg:text-xl lg:mt-0 lg:bottom-40 right-4 top-4 w-20 text-xs" : " right-6 lg:top-0 lg:bottom-40 text-xl w-36"}`}
            >
                <img src="/logos_whatsapp.png" 
                className={` hover:scale-125 
                ${isScrolled ?"h-4 w-4 " : " h-6 w-6"}`}
                alt="logos_whatsapp" />
                <span >657857548</span>
            </Link>
            </div>
        </nav>

    )
}