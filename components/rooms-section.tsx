"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { Check, Wind, Coffee, Bath, Eye, Sofa, DoorOpen, BedDouble, Users, Plus, ExternalLink, Waves } from "lucide-react"
import { motion } from "framer-motion"

const rooms = [
  {
    id: "princess",
    name: "Princess Room",
    altName: "Standard",
    rates: { "22hrs": "1,500", "12hrs": "800" },
    capacity: "2 pax",
    maxCapacity: "Up to 4 pax with extra bed",
    bed: "Double Bed",
    highlight: "Nature-Inspired Retreat",
    image: "/images/princess-20rom.jpg",
    amenities: ["Private Bathroom", "Hygiene Kit for 2", "Air-Conditioned", "Green & Gold Theme", "Tree Wall Art"],
    features: ["ac", "bath", "breakfast"],
  },
  {
    id: "prince",
    name: "Prince Room",
    altName: "Standard",
    rates: { "22hrs": "1,500", "12hrs": "800" },
    capacity: "2 pax",
    maxCapacity: "Up to 4 pax with extra bed",
    bed: "Bunk Beds",
    highlight: "Space-Saving Design",
    image: "/images/prince-20room.jpg",
    amenities: ["Private Bathroom", "Hygiene Kit for 2", "Air-Conditioned", "Bunk Bed Style", "Modern & Cozy"],
    features: ["ac", "bath", "breakfast"],
  },
  {
    id: "duchess",
    name: "Duchess Room",
    altName: "Deluxe",
    rates: { "22hrs": "2,500", "12hrs": "1,500" },
    capacity: "2 pax",
    maxCapacity: "Up to 4 pax with extra bed",
    bed: "Full Size Bed",
    highlight: "Garden & Pool View",
    image: "/images/duchess-20room.jpg",
    amenities: ["Private Bathroom", "Hygiene Kit for 2", "Air-Conditioned", "Peacock Art", "Sofa & Daybed"],
    features: ["ac", "bath", "breakfast", "view", "sofa"],
  },
  {
    id: "queen",
    name: "Queen Suite",
    altName: "Family Suite",
    rates: { "22hrs": "3,500", "12hrs": "2,000" },
    capacity: "2-4 pax",
    maxCapacity: "Up to 6 pax with extra bed",
    bed: "Queen Size Bed",
    highlight: "Family Suite",
    image: "/images/queen-20room.jpg",
    amenities: [
      "Private Bathroom",
      "Hygiene Kit for 2",
      "Air-Conditioned",
      "Lavender Accent Wall",
      "Ambient Ceiling Lighting",
      "Sofa & Night Stand",
    ],
    features: ["ac", "bath", "breakfast", "sofa", "closet"],
  },
  {
    id: "king",
    name: "King Suite",
    altName: "Premium Suite",
    rates: { "22hrs": "4,500", "12hrs": "2,500" },
    capacity: "2-4 pax",
    maxCapacity: "Up to 6 pax with extra bed",
    bed: "King Size Bed",
    highlight: "Premium Suite",
    image: "/images/jmp-9633.jpg",
    amenities: [
      "Private Bathroom",
      "Hygiene Kit for 2",
      "Air-Conditioned",
      "Direct Terrace Access",
      "Garden & Pool View",
      "Sofa Set & Table",
      "Wall Art Decor",
    ],
    features: ["ac", "bath", "breakfast", "view", "sofa", "terrace"],
  },
]

const featureIcons: Record<string, { icon: React.ReactNode; label: string }> = {
  ac: { icon: <Wind className="w-4 h-4" />, label: "Air-Conditioned" },
  bath: { icon: <Bath className="w-4 h-4" />, label: "Private Bathroom" },
  breakfast: { icon: <Coffee className="w-4 h-4" />, label: "Free Breakfast" },
  view: { icon: <Eye className="w-4 h-4" />, label: "Scenic View" },
  sofa: { icon: <Sofa className="w-4 h-4" />, label: "Sofa" },
  closet: { icon: <DoorOpen className="w-4 h-4" />, label: "Walk-in Closet" },
  terrace: { icon: <Eye className="w-4 h-4" />, label: "Terrace Access" },
}

export default function RoomsSection() {
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null)
  const formatPrice = (value: string) => Number(value.replace(/,/g, "")).toLocaleString()

  return (
    <section id="rooms" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-[#C5A028] font-medium tracking-widest uppercase mb-4 font-cinzel">Accommodations</p>
          <h2 className="font-cinzel-decorative text-4xl md:text-5xl text-[#0D7377] font-bold mb-6">
            Luxurious <span className="text-[#C5A028]">Rooms</span>
          </h2>
          <div className="w-24 h-1 bg-[#C5A028] mx-auto mb-8" />
          <p className="text-lg text-[#1A1A1A]/80 max-w-2xl mx-auto">
            Rest and rejuvenate in our elegantly appointed rooms featuring premium amenities—where comfort meets exceptional value for your perfect stay.
          </p>
        </motion.div>

        <motion.div 
          className="bg-[#FAF8F5] rounded-2xl p-6 mb-12"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row md:items-start md:gap-6">
            {/* Shared inclusions */}
            <div className="flex-1">
              <p className="font-cinzel text-xs uppercase tracking-widest text-[#C5A028] mb-2 font-bold">All Rooms Include</p>
              <div className="flex flex-col gap-1.5 text-sm text-[#1A1A1A]/80">
                <span className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#C5A028] flex-shrink-0" /> Private Bathroom & Hygiene Kit for 2
                </span>
                <span className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#C5A028] flex-shrink-0" /> Air-Conditioned Rooms
                </span>
                <span className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#C5A028] flex-shrink-0" /> WiFi Access
                </span>
                <span className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#C5A028] flex-shrink-0" /> Garden, Terrace & Roof Deck Access
                </span>
              </div>
            </div>

            <div className="w-px bg-[#C5A028]/20 self-stretch hidden md:block" />

            {/* 22hrs */}
            <div className="flex-1 mt-4 md:mt-0">
              <p className="font-cinzel text-xs uppercase tracking-widest text-[#C5A028] mb-2 font-bold">22-Hr Stay <span className="text-[#1A1A1A]/40 normal-case tracking-normal font-sans font-normal">(2pm – 12nn next day)</span></p>
              <div className="flex flex-col gap-1.5 text-sm text-[#1A1A1A]/80">
                <span className="flex items-center gap-2">
                  <Coffee className="w-4 h-4 text-[#C5A028] flex-shrink-0" /> Free Breakfast for 2
                </span>
                <span className="flex items-center gap-2">
                  <Waves className="w-4 h-4 text-[#C5A028] flex-shrink-0" /> Free Pool Access
                </span>
              </div>
            </div>

            <div className="w-px bg-[#C5A028]/20 self-stretch hidden md:block" />

            {/* 12hrs */}
            <div className="flex-1 mt-4 md:mt-0">
              <p className="font-cinzel text-xs uppercase tracking-widest text-[#C5A028] mb-2 font-bold">12-Hr Stay <span className="text-[#1A1A1A]/40 normal-case tracking-normal font-sans font-normal">(add-ons available)</span></p>
              <div className="flex flex-col gap-1.5 text-sm text-[#1A1A1A]/80">
                <span className="flex items-center gap-2">
                  <Coffee className="w-4 h-4 text-[#C5A028] flex-shrink-0" /> Breakfast — <span className="font-semibold text-[#0D7377] ml-0.5">₱200/pax</span>
                </span>
                <span className="flex items-center gap-2">
                  <Waves className="w-4 h-4 text-[#C5A028] flex-shrink-0" /> Pool Access — <span className="font-semibold text-[#0D7377] ml-0.5">₱150/pax</span>
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Room Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-12">
          {rooms.map((room, index) => (
            <motion.div
              key={room.id}
              className={`bg-[#FAF8F5] rounded-2xl overflow-hidden shadow-lg transition-all hover:shadow-xl ${
                selectedRoom === room.id ? "ring-4 ring-[#C5A028]" : ""
              }`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <div className="relative h-48">
                <Image src={room.image || "/placeholder.svg"} alt={room.name} fill className="object-cover" />
                {room.highlight && (
                  <span className="absolute top-3 right-3 bg-[#C5A028] text-[#0D7377] px-2 py-1 rounded-full text-xs font-bold">
                    {room.highlight}
                  </span>
                )}
              </div>

              <div className="p-5">
                <h3 className="font-cinzel text-lg text-[#0D7377] font-bold mb-1">{room.name}</h3>
                <p className="text-[#C5A028] text-xs font-medium mb-2">{room.altName}</p>

                <div className="flex items-center gap-2 text-[#1A1A1A]/70 text-xs mb-2">
                  <Users className="w-3 h-3" />
                  <span>{room.capacity}</span>
                  <span className="mx-1">|</span>
                  <BedDouble className="w-3 h-3" />
                  <span>{room.bed}</span>
                </div>

                <div className="flex flex-col gap-1 mb-3">
                  <span className="text-[#C5A028] text-2xl font-bold font-cinzel">₱{formatPrice(room.rates["22hrs"])} <span className="text-[#1A1A1A]/60 text-xs">/22hrs</span></span>
                  <span className="text-[#C5A028] text-lg font-bold font-cinzel">₱{formatPrice(room.rates["12hrs"])} <span className="text-[#1A1A1A]/60 text-xs">/12hrs</span></span>
                </div>

                {/* Feature Icons */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {room.features.slice(0, 4).map((feature) => (
                    <span
                      key={feature}
                      className="text-[#0D7377] bg-[#0D7377]/10 p-1.5 rounded-full"
                      title={featureIcons[feature]?.label}
                    >
                      {featureIcons[feature]?.icon}
                    </span>
                  ))}
                </div>

                {/* Unique Amenities */}
                <div className="space-y-1 mb-3 text-xs text-[#1A1A1A]/70">
                  {room.amenities
                    .filter(
                      (a) =>
                        !a.includes("Private Bathroom") && !a.includes("Air-Conditioned") && !a.includes("Hygiene Kit"),
                    )
                    .slice(0, 2)
                    .map((amenity, idx) => (
                      <p key={idx} className="flex items-start gap-1">
                        <Check className="w-3 h-3 text-[#C5A028] mt-0.5 flex-shrink-0" />
                        {amenity}
                      </p>
                    ))}
                </div>

                <div className="bg-[#0D7377]/5 rounded-lg p-2 mb-3">
                  <p className="text-xs text-[#0D7377] flex items-center gap-1">
                    <Plus className="w-3 h-3" />
                    {room.maxCapacity}
                  </p>
                </div>

                <button
                  className="w-full bg-[#0D7377] text-white py-2.5 rounded-lg font-medium text-sm hover:bg-[#0D7377]/90 transition-colors"
                  onClick={() => {
                    setSelectedRoom(room.id)
                    // Dispatch custom event with room name
                    window.dispatchEvent(new CustomEvent('selectPackage', { detail: `${room.name}` }))
                    // Scroll to contact form
                    setTimeout(() => {
                      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                    }, 100)
                  }}
                >
                  Book This Room
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="bg-[#0D7377] rounded-2xl p-8 text-white">
          <h3 className="font-cinzel-decorative text-2xl text-[#C5A028] font-bold mb-6 text-center">
            Room Booking Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            <div className="bg-white/10 rounded-xl p-5">
              <p className="text-[#C5A028] font-bold mb-2 font-cinzel text-sm">Reservation Fee</p>
              <p className="text-xl font-bold">₱500</p>
              <p className="text-xs opacity-70">Non-refundable</p>
            </div>
            <div className="bg-white/10 rounded-xl p-5">
              <p className="text-[#C5A028] font-bold mb-2 font-cinzel text-sm">Extra Bed (Single)</p>
              <p className="text-xl font-bold">₱300</p>
              <p className="text-xs opacity-70">per night</p>
            </div>
            <div className="bg-white/10 rounded-xl p-5">
              <p className="text-[#C5A028] font-bold mb-2 font-cinzel text-sm">Extra Bed (Double)</p>
              <p className="text-xl font-bold">₱500</p>
              <p className="text-xs opacity-70">per night</p>
            </div>
            <div className="bg-white/10 rounded-xl p-5">
              <p className="text-[#C5A028] font-bold mb-2 font-cinzel text-sm">Check-in / Check-out</p>
              <p className="text-xl font-bold">2PM - 12NN</p>
              <p className="text-xs opacity-70">22 hours stay</p>
            </div>
          </div>
        </div>

        <motion.div
          className="mx-auto mt-8 w-full max-w-3xl rounded-2xl border border-[#C5A028]/25 bg-[#FAF8F5] px-5 py-4 md:px-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <p className="text-center font-cinzel text-sm uppercase tracking-[0.3em] text-[#C5A028]">Compare Before You Check In</p>
          <p className="mt-3 text-center text-sm text-[#1A1A1A]/75 md:text-base">
            For a cleaner side-by-side view of room rates and a printable copy you can share with guests, open our full rate sheet online.
          </p>
          <a
            href="https://menu.villakathreyna.com/rooms"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C5A028]/30 bg-[#0D7377] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0D7377]/90"
          >
            Open Printable Room Rates
            <ExternalLink className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
