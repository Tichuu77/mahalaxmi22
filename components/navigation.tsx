"use client"

import { useState, useCallback, memo } from "react"
import { Menu, X, Phone, ShieldCheck, Calendar } from "lucide-react"
import Link from "next/link"

const navLinks = [
  { href: "#about",         label: "About"         },
  { href: "#projects",      label: "Plots"         },
  { href: "#amenities",     label: "Amenities"     },
  { href: "#location",      label: "Location"      },
  { href: "#other-projects",label: "Projects"      },
  { href: "#gallery",       label: "Gallery"       },
  { href: "#faq",           label: "FAQs"          },
  { href: "#contact",       label: "Contact"       },
]

const DesktopLinks = memo(function DesktopLinks() {
  return (
    <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
      {navLinks.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="text-stone-700 hover:text-[#C9862b] font-semibold text-xs xl:text-sm py-1.5 px-2.5 rounded-md transition-colors"
        >
          {link.label}
        </a>
      ))}
    </nav>
  )
})

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const toggle = useCallback(() => setIsOpen((prev) => !prev), [])
  const closeMenu = useCallback(() => setIsOpen(false), [])

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-xs">

      {/* Top micro bar */}
      <div className="bg-[#1e3831] text-white text-[11px] py-1.5 px-4 sm:px-8 flex justify-between items-center border-b border-[#C9862b]/20">
        <div className="flex items-center gap-2 truncate">
          <ShieldCheck size={13} className="text-[#C9862b] shrink-0" />
          <span className="font-medium tracking-wide truncate">
            Mahalaxmi Nagar 51 · Mouza Sumthana
          </span>
          <span className="hidden sm:inline text-white/40">|</span>
          <span className="hidden sm:inline text-[#C9862b] font-semibold whitespace-nowrap">
            MahaRERA: PP1190002602003
          </span>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-[10px] text-white/70 hidden md:inline">Sales Desk: Parmanand Bopche</span>
          <a
            href="tel:+919822942446"
            className="flex items-center gap-1 font-bold text-[#C9862b] hover:text-white transition-colors whitespace-nowrap"
          >
            <Phone size={11} />
            +91 9822942446
          </a>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-18">

          {/* Logo & Brand Identity */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
            <img
              src="/Malaxmi-Final-Logo.-2png.png"
              alt="Mahalaxmi Infra Logo"
              className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              width={48}
              height={48}
            />
            <div className="flex flex-col">
              <span
                className="text-base sm:text-lg font-black tracking-tight text-[#1e3831] leading-none"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                MAHALAXMI INFRA
              </span>
              <span className="text-[9px] sm:text-[10px] font-bold text-[#C9862b] tracking-wider uppercase mt-0.5">
                Mahalaxmi Nagar 51 · Anaya
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <DesktopLinks />

          {/* Right Action Button */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#contact"
              className="px-4 py-2.5 rounded-xl text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-1.5 active:scale-95"
              style={{
                background: "linear-gradient(135deg, #C9862b 0%, #a86a1a 100%)",
                fontFamily: "'Poppins', sans-serif",
              }}
            >
              <Calendar size={13} />
              <span>Book Site Visit</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href="tel:+919822942446"
              className="w-9 h-9 rounded-full bg-[#30534A]/8 flex items-center justify-center text-[#C9862b]"
              aria-label="Call Sales"
            >
              <Phone size={16} />
            </a>
            <button
              onClick={toggle}
              className="p-2 rounded-lg text-stone-700 hover:text-[#C9862b] focus:outline-hidden cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-stone-200 px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200 shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="block text-stone-800 hover:text-[#C9862b] font-semibold text-sm py-2 px-3 rounded-lg hover:bg-stone-50 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-stone-100 flex flex-col gap-2">
            <a
              href="#contact"
              onClick={closeMenu}
              className="w-full py-3 rounded-xl text-white font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-md"
              style={{
                background: "linear-gradient(135deg, #C9862b 0%, #a86a1a 100%)",
              }}
            >
              <Calendar size={14} />
              <span>Book Site Visit</span>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
