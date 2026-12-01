"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useSwipe } from "@/lib/useSwipe";

interface RoomsProps {
  onOpenBooking: (category: string) => void;
}

export default function Rooms({ onOpenBooking }: RoomsProps) {
  const [activeRoomIndex, setActiveRoomIndex] = useState(0);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const rooms = [
    {
      id: "executive-room",
      name: "Executive Room",
      tagline: "350 sq ft with a king bed",
      images: [
        "/images/tasey-17.jpeg",
        "/images/tasey-17b.jpeg",
        "/images/tasey-17c.jpeg",
        "/images/tasey-17d.jpeg",
      ],
      price: "₹4,200",
      per: "per night + taxes",
      size: "350 sq ft",
      view: "Hill-facing window",
      occupancy: "2 guests",
      desc: "The photo shows an upholstered headboard, split AC, curtains, a TV unit, and a marble floor.",
      specs: "King bed, hill-facing window, marble bathroom, split AC, Wi-Fi, tea and coffee.",
    },
    {
      id: "luxury-room",
      name: "Luxury Room",
      tagline: "450 sq ft with a private balcony",
      images: [
        "/images/tasey-16.jpeg",
        "/images/tasey-16b.jpeg",
        "/images/tasey-16c.jpeg",
        "/images/tasey-16d.jpeg",
      ],
      price: "₹4,800",
      per: "per night + taxes",
      size: "450 sq ft",
      view: "Balcony and hill view",
      occupancy: "Up to 3 guests",
      desc: "A larger room with a private balcony, seating area, curtains, and a tiled bathroom.",
      specs: "Private balcony, king bed, AC, bathroom, tea and coffee, seating area, Wi-Fi.",
    },
    {
      id: "suite-room",
      name: "Suite Room",
      tagline: "700 sq ft with a separate living room",
      images: [
        "/images/tasey-04.jpeg",
        "/images/tasey-04b.jpeg",
        "/images/tasey-04c.jpeg",
        "/images/tasey-04d.jpeg",
      ],
      price: "₹7,200",
      per: "per night + taxes",
      size: "700 sq ft",
      view: "Curtained window",
      occupancy: "Up to 4 guests",
      desc: "The photo shows a leather headboard, a patterned accent wall, a separate sitting nook with a sofa and chairs, split AC, and curtains.",
      specs: "Separate living room, king bed, split AC, bathroom, room service, Wi-Fi.",
    },
  ];

  const activeRoom = rooms[activeRoomIndex];
  const swipe = useSwipe((step) =>
    setActiveImageIndex((i) => (i + step + activeRoom.images.length) % activeRoom.images.length),
  );

  return (
    <section id="rooms" className="py-20 sm:py-28 bg-[#F8F3EA] text-[#011A51]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <h2 className="font-serif-luxury text-[28px] sm:text-[40px] text-[#011A51]">
          Rooms and suites
        </h2>
        <p className="mt-3 text-[16px] leading-[1.6] text-[#605A50] max-w-md">
          Room sizes, bed types, and visible furnishings are listed with each room.
        </p>
        {/* Every rate in plain text, so the page shows what the structured data says. */}
        <p className="mt-2 text-[16px] leading-[1.6] text-[#605A50] max-w-xl">
          {rooms.map((room, idx) => (
            <span key={room.id}>
              {idx > 0 && " · "}
              {room.name} {room.price}
            </span>
          ))}{" "}
          per night + taxes.
        </p>

        {/* Room Tabs */}
        <div className="flex flex-wrap gap-2 mt-8 mb-10 border-b border-[#E5DCCB]">
          {rooms.map((room, idx) => (
            <button
              key={room.id}
              onClick={() => {
                setActiveRoomIndex(idx);
                setActiveImageIndex(0);
              }}
              className={`px-1 py-2.5 mr-6 text-[16px] border-b-2 transition-colors ${
                activeRoomIndex === idx
                  ? "text-[#011A51] border-[#A95A01]"
                  : "text-[#605A50] border-transparent hover:text-[#011A51]"
              }`}
            >
              {room.name}
            </button>
          ))}
        </div>

        {/* Active Room */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div {...swipe} className="lg:col-span-7 relative min-h-[300px] sm:min-h-[420px] rounded overflow-hidden group">
            {/* Every room photo is stacked here and loads ahead of time, so the arrows
                and room tabs switch at once. With one <img> whose src changed, the old
                photo stayed on screen until the new one downloaded, which on a slow
                phone looked like the same photo for every room. */}
            {rooms.flatMap((room, roomIdx) =>
              room.images.map((src, imgIdx) => {
                const shown = roomIdx === activeRoomIndex && imgIdx === activeImageIndex;
                return (
                  <Image
                    key={src}
                    src={src}
                    alt={shown ? room.name : ""}
                    aria-hidden={!shown}
                    fill
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className={`object-cover transition-opacity duration-300 ${shown ? "opacity-100" : "opacity-0"}`}
                    priority={roomIdx === 0 && imgIdx === 0}
                  />
                );
              }),
            )}
            {activeRoom.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveImageIndex(
                      (activeImageIndex - 1 + activeRoom.images.length) % activeRoom.images.length
                    )
                  }
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-9 rounded-full bg-[#011A51]/90 hover:bg-[#011A51] ring-1 ring-white/80 shadow-md text-white transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveImageIndex((activeImageIndex + 1) % activeRoom.images.length)
                  }
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-9 rounded-full bg-[#011A51]/90 hover:bg-[#011A51] ring-1 ring-white/80 shadow-md text-white transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
                  {activeRoom.images.map((_, imgIdx) => (
                    <button
                      key={imgIdx}
                      type="button"
                      onClick={() => setActiveImageIndex(imgIdx)}
                      aria-label={`Go to photo ${imgIdx + 1}`}
                      className={`h-1.5 rounded transition-all duration-300 ${
                        imgIdx === activeImageIndex ? "w-6 bg-white" : "w-1.5 bg-white/60 hover:bg-white/90"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <h3 className="font-serif-luxury text-[28px] text-[#011A51]">
              {activeRoom.name}
            </h3>
            <p className="mt-1 text-[16px] text-[#605A50]">{activeRoom.tagline}</p>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="font-serif-luxury text-[28px] text-[#011A51]">
                {activeRoom.price}
              </span>
              <span className="text-[14px] text-[#605A50]">{activeRoom.per}</span>
            </div>

            <p className="mt-4 text-[16px] leading-[1.6] text-[#605A50] max-w-md">
              {activeRoom.desc}
            </p>

            <p className="mt-4 text-[16px] leading-[1.6] text-[#605A50] max-w-md">
              {activeRoom.size} &middot; {activeRoom.view} &middot; {activeRoom.occupancy}
            </p>

            <p className="mt-2 text-[16px] leading-[1.6] text-[#605A50] max-w-md">
              {activeRoom.specs}
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => onOpenBooking(activeRoom.name)}
                className="px-6 py-3 rounded bg-[#011A51] hover:bg-[#A95A01] text-[#FFFDF9] text-[16px] font-medium transition-colors"
              >
                Reserve {activeRoom.name}
              </button>
            </div>
          </div>
        </div>

        {/* House rules a guest needs before booking. The Hotel structured data in layout.tsx repeats these. */}
        <div className="mt-12 pt-8 border-t border-[#E5DCCB]">
          <h3 className="font-serif-luxury text-[22px] text-[#011A51]">Good to know</h3>
          <ul className="mt-3 space-y-1.5 text-[16px] leading-[1.6] text-[#605A50] list-disc pl-5">
            <li>Check-in 11:00 AM, check-out 1:00 PM</li>
            <li>Free Wi-Fi and free parking for guests</li>
            <li>Breakfast at Haldi, paid separately</li>
            <li>Room service from 8:30 AM to 10:30 PM</li>
            <li>We accept cash, UPI, and credit and debit cards</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
