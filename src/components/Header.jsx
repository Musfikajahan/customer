import { useState } from "react";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="flex items-center justify-between px-5 md:px-20 py-3 bg-white text-black shadow relative">
            <div className="font-bold text-[20px] md:text-[22px]">
                CS — Ticket System
            </div>

            {/* hamburger button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden text-[#000000] font-bold text-2xl z-50 cursor-pointer"
            >
                {isOpen ? "✕" : "☰"}
            </button>

{/* desktop responsive */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-11 text-[16px] md:text-[18px]">
                <a href="#">Home</a>
                <a href="#">FAQ</a>
                <a href="#">Changelog</a>
                <a href="#">Blog</a>
                <a href="#">Download</a>
                <a href="#">Contact</a>
                <button
                    className="px-4 md:px-5 py-2 md:py-3 rounded-lg text-white
            bg-gradient-to-br from-[#632EE3] to-[#9F62F2]
            shadow-md cursor-pointer transition text-[16px] md:text-[19px] font-semibold"
                >
                    + New Ticket
                </button>
            </nav>

{/* mobile responsive */}
            <div
                className={`fixed top-0 right-0 h-[400px] w-[180px] bg-white shadow-lg z-40 flex flex-col p-6 gap-6 text-[18px] ${isOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <a href="#">Home</a>
                <a href="#">FAQ</a>
                <a href="#">Changelog</a>
                <a href="#">Blog</a>
                <a href="#">Download</a>
                <a href="#">Contact</a>
                <button
                    className="w-[140px] px-4 py-2 rounded-lg text-white
            bg-gradient-to-br from-[#632EE3] to-[#9F62F2]
            shadow-md cursor-pointer transition text-[16px] font-semibold"
                >
                    + New Ticket
                </button>
            </div>
        </header>
    );
};
