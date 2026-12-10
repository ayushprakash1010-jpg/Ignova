import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { COMPANY } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#F4F0E8] border-t border-[#E8E2D5] text-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-12">
          
          {/* Column 1: Brand & Mandate */}
          <div className="lg:col-span-5 pr-0 lg:pr-8">
            <Link href="/" className="inline-block mb-4" aria-label="IGNOVA Consulting Homepage">
              <div className="relative h-10 sm:h-11 w-36 sm:w-40">
                <Image
                  src="/images/ignova-logo.png"
                  alt="IGNOVA Consulting Logo"
                  fill
                  sizes="160px"
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="text-base sm:text-[17px] font-medium text-[#0B2038]/90 leading-relaxed max-w-md">
              Talent acquisition &middot; Talent development &middot; Growth &amp; transformation
            </p>
            <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed mt-2.5 max-w-md">
              IGNOVA Consulting connects people to business execution from shop floor to boardroom.
            </p>
          </div>

          {/* Column 2: Firm */}
          <div className="lg:col-span-2">
            <h4 className="text-[15px] sm:text-base font-bold uppercase tracking-wider text-[#0B2038] mb-4 font-accent">
              Firm
            </h4>
            <ul className="space-y-3 text-[15px] sm:text-base">
              <li>
                <Link href="/about" className="text-slate-700 hover:text-[#A84D14] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/approach" className="text-slate-700 hover:text-[#A84D14] transition-colors">
                  Our Approach
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-700 hover:text-[#A84D14] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-2">
            <h4 className="text-[15px] sm:text-base font-bold uppercase tracking-wider text-[#0B2038] mb-4 font-accent">
              Services
            </h4>
            <ul className="space-y-3 text-[15px] sm:text-base">
              <li>
                <Link href="/services/triage" className="text-slate-700 hover:text-[#A84D14] transition-colors">
                  IGNOVA Triage
                </Link>
              </li>
              <li>
                <Link href="/services/edge" className="text-slate-700 hover:text-[#A84D14] transition-colors">
                  IGNOVA Edge
                </Link>
              </li>
              <li>
                <Link href="/services/project-execution" className="text-slate-700 hover:text-[#A84D14] transition-colors">
                  Project Execution
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Direct Presence */}
          <div className="lg:col-span-3">
            <h4 className="text-[15px] sm:text-base font-bold uppercase tracking-wider text-[#0B2038] mb-4 font-accent">
              Connect
            </h4>
            <ul className="space-y-3 text-[15px] sm:text-base">
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="inline-flex items-center gap-2.5 text-slate-700 hover:text-[#A84D14] transition-colors"
                >
                  <Mail className="w-[18px] h-[18px] text-[#A84D14] flex-shrink-0" />
                  <span className="break-all">{COMPANY.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${COMPANY.phoneRaw}`}
                  className="inline-flex items-center gap-2.5 text-slate-700 hover:text-[#A84D14] transition-colors"
                >
                  <Phone className="w-[18px] h-[18px] text-[#A84D14] flex-shrink-0" />
                  <span>{COMPANY.phone}</span>
                </a>
              </li>
              <li>
                <div className="inline-flex items-start gap-2.5 text-slate-700 text-[15px] sm:text-base">
                  <MapPin className="w-[18px] h-[18px] text-[#A84D14] flex-shrink-0 mt-1" />
                  <span>{COMPANY.address}</span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-[#E8E2D5] flex flex-col sm:flex-row items-center justify-between gap-4 text-[15px] text-slate-600">
          <p>&copy; {currentYear} IGNOVA Consulting &amp; Academy. All rights reserved.</p>
          <p className="font-accent tracking-wide text-slate-600">
            Enabling execution &amp; impact.
          </p>
        </div>
      </div>
    </footer>
  );
}
