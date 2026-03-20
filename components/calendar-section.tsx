"use client"

import { motion } from "framer-motion"
import { Calendar } from "lucide-react"

export default function CalendarSection() {
  // Google Calendar ID for Villa Kathreyena Events
  const CALENDAR_ID = "villakathreynaevents@gmail.com"

  return (
    <section id="calendar" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-[#C5A028] font-medium tracking-widest uppercase mb-4 font-cinzel text-sm">
            Plan Your Event
          </p>
          <h2 className="font-cinzel text-4xl md:text-5xl text-[#0D7377] font-bold mb-6">
            Check Our <span className="text-[#C5A028]">Availability</span>
          </h2>
          <div className="w-24 h-1 bg-[#C5A028] mx-auto mb-8" />
          <p className="text-lg text-[#1A1A1A]/80 max-w-2xl mx-auto">
            View available dates for your celebrations and book the perfect day
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-white rounded-xl overflow-hidden shadow-lg border border-[#C5A028]/20 mb-8"
        >
          <iframe
            src={`https://calendar.google.com/calendar/embed?src=${encodeURIComponent(
              CALENDAR_ID
            )}&ctz=Asia%2FManila&hl=en&showTitle=1&showNav=1&showDate=1&showPrint=0&showTabs=1&showTz=1&mode=MONTH`}
            width="100%"
            height="650"
            frameBorder="0"
            scrolling="no"
            className="w-full"
            style={{ border: "none" }}
          ></iframe>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="p-6 bg-gradient-to-br from-[#0D7377]/5 to-[#C5A028]/5 rounded-lg border border-[#C5A028]/20">
            <div className="flex items-start gap-4">
              <Calendar className="w-6 h-6 text-[#C5A028] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-[#0D7377] mb-2">How to Book</h3>
                <p className="text-[#1A1A1A]/70">
                  Select your desired date from the calendar above, then fill out our contact form or call us directly to confirm your reservation.
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 bg-gradient-to-br from-[#0D7377]/5 to-[#C5A028]/5 rounded-lg border border-[#C5A028]/20">
            <div className="flex items-start gap-4">
              <Calendar className="w-6 h-6 text-[#C5A028] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-[#0D7377] mb-2">Need Help?</h3>
                <p className="text-[#1A1A1A]/70">
                  Contact us at{" "}
                  <a
                    href="https://www.facebook.com/villakathreyna"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C5A028] font-medium hover:text-[#0D7377] transition-colors"
                  >
                    facebook.com/villakathreyna
                  </a>{" "}
                  or{" "}
                  <a
                    href="mailto:villakathreynaevents@gmail.com"
                    className="text-[#C5A028] font-medium hover:text-[#0D7377] transition-colors"
                  >
                    villakathreynaevents@gmail.com
                  </a>{" "}
                  for immediate assistance.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
