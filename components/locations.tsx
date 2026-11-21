"use client"

import { Route, School, Building2, ShoppingBag, Hospital, Plane, Train, MapPin, Car, Phone } from "lucide-react"

const connectivityNodes = [
  {
    icon: Route,
    landmark: "Samruddhi Mahamarg",
    distance: "Direct Interchange",
    time: "2 Mins",
    detail: "Directly touching the Samruddhi Expressway interchange for rapid connectivity.",
  },
  {
    icon: ShoppingBag,
    landmark: "D-Mart & Retail Zone",
    distance: "2.5 Km",
    time: "5 Mins",
    detail: "Hypermarket, grocery essentials, restaurants, and local convenience centers.",
  },
  {
    icon: Building2,
    landmark: "MIHAN SEZ & Tech Park",
    distance: "4.8 Km",
    time: "7 Mins",
    detail: "Home to Infosys, TCS, Tech Mahindra, Boeing MRO & 50,000+ professionals.",
  },
  {
    icon: Hospital,
    landmark: "AIIMS & NCI Hospital",
    distance: "5.5 Km",
    time: "8 Mins",
    detail: "All India Institute of Medical Sciences & National Cancer Institute facilities.",
  },
  {
    icon: Train,
    landmark: "Nagpur Metro Phase 3",
    distance: "4.0 Km",
    time: "8 Mins",
    detail: "Rapid transit corridor ensuring fast, traffic-free commute to Nagpur city.",
  },
  {
    icon: Plane,
    landmark: "International Airport",
    distance: "12 Km",
    time: "15 Mins",
    detail: "Quick airport run via signal-free outer ring corridors.",
  },
]

export function LocationsSection() {
  return (
    <section id="location" className="py-14 sm:py-20 bg-stone-50 border-b border-stone-100">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#30534A]/8 text-[#1e3831] text-xs font-bold uppercase tracking-wider mb-2">
            <MapPin size={12} className="text-[#C9862b]" />
            MOUZA SUMTHANA, NAGPUR
          </div>
          <h2
            className="text-2xl sm:text-4xl font-extrabold text-[#1e3831] leading-tight mb-2"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Connected to Everything <span style={{ color: "#C9862b" }}>That Matters</span>
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            Touching Samruddhi Mahamarg Corridor, minutes from MIHAN SEZ, AIIMS, and Wardha Road.
          </p>
        </div>

        {/* Transit Nodes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {connectivityNodes.map((node) => {
            const Icon = node.icon
            return (
              <div
                key={node.landmark}
                className="p-4 sm:p-5 rounded-2xl bg-white border border-stone-200 shadow-xs hover:shadow-md transition-all duration-300 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-[#30534A]/8 flex items-center justify-center shrink-0">
                  <Icon size={20} className="text-[#C9862b]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="text-sm font-bold text-[#1e3831] truncate">
                      {node.landmark}
                    </h3>
                    <span className="text-xs font-extrabold text-[#C9862b] shrink-0">
                      {node.time}
                    </span>
                  </div>
                  <div className="text-[11px] font-semibold text-stone-500 mb-1">
                    {node.distance}
                  </div>
                  <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                    {node.detail}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Map / Visit Directions Card */}
        <div className="rounded-2xl p-6 sm:p-8 bg-[#1e3831] text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-[10px] font-bold tracking-widest uppercase text-[#C9862b] block mb-1">
              FREE SITE VISIT AVAILABLE
            </span>
            <h3 className="text-lg sm:text-2xl font-bold mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Experience the Ground Reality at Mouza Sumthana
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 max-w-xl">
              We arrange daily scheduled visits with free cab pickup &amp; drop from anywhere in Nagpur. Walk the wide internal concrete roads and review live plot boundary markers.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="tel:+919822942446"
              className="px-5 py-3 rounded-xl bg-[#C9862b] hover:bg-[#b57522] text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-2 shadow-lg"
            >
              <Phone size={14} />
              <span>Call (+91 9822942446)</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}
