"use client";

import * as React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";
import { Mail, ArrowRight, Clock, CheckCircle } from "lucide-react";

interface TimezoneSnapshot {
  pht: string;
  est: string;
  gmt: string;
}

export function ContactCta() {
  const [clocks, setClocks] = React.useState<TimezoneSnapshot | null>(null);

  React.useEffect(() => {
    const updateClocks = () => {
      const now = new Date();
      const fmt = (tz: string) =>
        new Intl.DateTimeFormat("en-US", {
          timeZone: tz,
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(now);

      setClocks({
        pht: fmt("Asia/Manila"),
        est: fmt("America/New_York"),
        gmt: fmt("Europe/London"),
      });
    };

    updateClocks();
    const timer = setInterval(updateClocks, 30_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="w-full py-10 md:py-14 bg-white">
      <Reveal className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-xl bg-[#7a4e2d] border border-[#945e35] text-white">
          <div className="max-w-2xl mx-auto space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#643e22] border border-[#7d4f2c] px-3.5 py-1 text-xs font-mono font-semibold text-[#f2e7dc]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
              Ready for Hire • Full-Time or Part-Time (11 PM – 6 AM PHT)
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Need Reliable Execution for Your Store or Operations?
            </h2>

            <p className="text-base text-[#f0e2d3] leading-relaxed">
              Let&apos;s discuss your workflow and operational requirements. No guesswork, no exaggerated claims—just 
              disciplined, detail-oriented virtual assistance backed by technical skill.
            </p>

            {/* Calendar Beaver Mascot & Live Global Timezone Sync Bar */}
            <div className="mx-auto max-w-xl rounded-2xl bg-[#fbf7f2] text-stone-900 border border-[#ebdccb] p-3.5 sm:p-4 shadow-lg flex flex-col sm:flex-row items-center gap-3.5 text-left">
              <div className="relative h-14 w-14 sm:h-16 sm:w-16 shrink-0 drop-shadow-sm">
                <Image
                  src="/images/mascot/beaver-calendar.webp"
                  alt="Dexter's beaver mascot holding availability calendar"
                  fill
                  sizes="64px"
                  className="object-contain"
                />
              </div>
              <div className="space-y-1 flex-1 min-w-0 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span className="text-xs sm:text-sm font-extrabold text-stone-900">
                    Global Sync Ready
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100/90 border border-emerald-300/80 px-2 py-0.5 text-[10px] font-mono font-bold text-emerald-900">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse" />
                    Live Timezone Clock
                  </span>
                </div>
                <p className="text-[11px] font-mono font-semibold text-[#8c532b]">
                  {clocks ? (
                    <>
                      PHT {clocks.pht} • US EST {clocks.est} • UK GMT {clocks.gmt}
                    </>
                  ) : (
                    <>Shift: 11:00 PM – 6:00 AM PHT • US EST &amp; UK GMT Overlap</>
                  )}
                </p>
              </div>
            </div>

            <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
              <Magnetic strength={0.22}>
                <Button href="/contact" size="lg" className="font-bold bg-white hover:bg-[#faf5ee] text-[#7a4e2d] shadow-md">
                  Send an Inquiry / Hire Me <ArrowRight className="h-4 w-4 ml-1.5" />
                </Button>
              </Magnetic>
              <Magnetic strength={0.18}>
                <Button
                  href="mailto:balbuena.dexter.va@gmail.com"
                  variant="outline"
                  size="lg"
                  external
                  className="font-medium bg-transparent border-white/40 text-white hover:bg-white/10"
                >
                  <Mail className="h-4 w-4 mr-1.5" /> Direct Email
                </Button>
              </Magnetic>
            </div>

            <div className="pt-6 border-t border-[#8f5d36] flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-[#eddccf]">
              <span className="flex items-center gap-1.5">
                <CheckCircle className="h-3.5 w-3.5 text-emerald-300" />
                Direct Communication
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#f5d5b8]" />
                US, UK, AU Hours Friendly
              </span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
