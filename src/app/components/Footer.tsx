import { Link } from "react-router";
import {
  Instagram,
  Mail,
  Phone,
  MapPin,
  Linkedin,
} from "lucide-react";
import { BrandLogo } from "./utils";
import { SALES_EMAIL, buildSimpleMailto, openMailClient } from "../lib/mail";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const marketplaceUrl = "https://api-marketplace-uat.sealsure.in";

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white">
      <div className="container mx-auto px-4 pt-0 pb-4 lg:px-8 lg:pt-0 lg:pb-5">
        <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          <div className="-mt-4 lg:col-span-2 lg:-mt-5">
            <div className="mb-0 flex items-center gap-3">
              <BrandLogo size="lg" showName={false} />
            </div>
            <p className="mb-3 -mt-1 max-w-md leading-relaxed text-blue-100">
              Enterprise digital onboarding platform providing secure electronic
              signatures, identity verification, stamp duty services, and
              regulatory compliance solutions.
            </p>
            <div className="space-y-2">
              <a
                href={buildSimpleMailto(SALES_EMAIL)}
                onClick={(event) => {
                  event.preventDefault();
                  openMailClient(buildSimpleMailto(SALES_EMAIL));
                }}
                className="flex items-center gap-2 text-blue-200 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4" />
                <span>{SALES_EMAIL}</span>
              </a>
              <a
                href="tel:+919823888052"
                className="flex items-center gap-2 text-blue-200 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4" />
                <span>+91 9823888052</span>
              </a>
              <div className="flex items-start gap-2 text-blue-200">
                <MapPin className="mt-1 h-4 w-4 flex-shrink-0" />
                <span>Pune, India</span>
              </div>
            </div>
          </div>

          <div className="lg:self-end">
            <h3 className="mb-2 text-lg font-semibold">Products</h3>
            <ul className="space-y-1.5">
              <li>
                <Link
                  to="/esign"
                  className="text-blue-200 transition-colors hover:text-white"
                >
                  eSign Platform
                </Link>
              </li>
              <li>
                <Link
                  to="/estamp"
                  className="text-blue-200 transition-colors hover:text-white"
                >
                  e-Stamp Service
                </Link>
              </li>
              <li>
                <Link
                  to="/kyc"
                  className="text-blue-200 transition-colors hover:text-white"
                >
                  KYC/AML Verification
                </Link>
              </li>
              <li>
                <Link
                  to="/noi"
                  className="text-blue-200 transition-colors hover:text-white"
                >
                  NOI Filing
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:self-end">
            <h3 className="mb-2 text-lg font-semibold">Company</h3>
            <ul className="space-y-1.5">
              <li>
                <Link
                  to="/about"
                  className="text-blue-200 transition-colors hover:text-white"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-blue-200 transition-colors hover:text-white"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/resources"
                  className="text-blue-200 transition-colors hover:text-white"
                >
                  Resources
                </Link>
              </li>
              <li>
                <a
                  href="#careers"
                  className="text-blue-200 transition-colors hover:text-white"
                >
                  Careers
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:self-end">
            <h3 className="mb-2 text-lg font-semibold">Developers</h3>
            <ul className="space-y-1.5">
              <li>
                <a
                  href={marketplaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-200 transition-colors hover:text-white"
                >
                  API Documentation
                </a>
              </li>
              <li>
                <a
                  href={marketplaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-200 transition-colors hover:text-white"
                >
                  Get API Keys
                </a>
              </li>
              <li>
                <Link
                  to="/pricing"
                  className="text-blue-200 transition-colors hover:text-white"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <a
                  href="#status"
                  className="text-blue-200 transition-colors hover:text-white"
                >
                  API Status
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-4 border-t border-blue-800 pt-4">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="text-center text-sm text-blue-200 md:text-left">
              {"\u00A9"} {currentYear} SealSure by Contisoft Technologies. All
              rights reserved.
            </div>
            <div className="flex items-center gap-6">
              <a
                href="https://www.instagram.com/contisofttechnologies/"
                className="text-blue-200 transition-colors hover:text-white"
                aria-label="Instagram"
                target="_blank"
                rel="noreferrer"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://in.linkedin.com/company/contisoft-technologies-llp"
                className="text-blue-200 transition-colors hover:text-white"
                aria-label="LinkedIn"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <a
                href="#privacy"
                className="text-blue-200 transition-colors hover:text-white"
              >
                Privacy Policy
              </a>
              <span className="text-blue-400">{"\u2022"}</span>
              <a
                href="#terms"
                className="text-blue-200 transition-colors hover:text-white"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
