import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";
import { Button } from "./ui/button";
import { motion, AnimatePresence } from "motion/react";
import { BrandLogo } from "./utils";
import { SALES_EMAIL, buildSimpleMailto, openMailClient } from "../lib/mail";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const location = useLocation();

  const productsMenu = [
    {
      category: "Digital Signature",
      items: [
        {
          name: "eSign Platform",
          path: "/esign",
          desc: "Aadhaar OTP & DSC-based digital signatures",
          icon: "ES",
        },
      ],
    },
    {
      category: "Verification Services",
      items: [
        {
          name: "KYC/AML",
          path: "/kyc",
          desc: "AI-powered identity verification",
          icon: "KY",
        },
      ],
    },
    {
      category: "Compliance & Regulatory",
      items: [
        {
          name: "e-Stamp",
          path: "/estamp",
          desc: "Online stamp duty payment via SHCIL",
          icon: "ST",
        },
        {
          name: "NOI Filing",
          path: "/noi",
          desc: "Mortgage registration under Section 89B",
          icon: "NO",
        },
        {
          name: "ESBTR",
          path: "/esbtr",
          desc: "Electronic Secure Bank and Treasury Receipt for Maharashtra only",
          icon: "EB",
        },
      ],
    },
  ];

  const solutionsMenu = [
    {
      title: "By Industry",
      items: [
        { name: "Banking & Finance", path: "/contact" },
        { name: "Real Estate", path: "/contact" },
        // { name: "Healthcare", path: "/contact" },
        { name: "HR & Recruitment", path: "/contact" },
      ],
    },
    {
      title: "By Use Case",
      items: [
        { name: "Customer Onboarding", path: "/contact" },
        { name: "Document Signing", path: "/esign" },
        { name: "Identity Verification", path: "/kyc" },
        { name: "Compliance Management", path: "/contact" },
      ],
    },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveMenu(null);
  }, [location]);

  const navLinkClass =
    "flex h-13 items-center whitespace-nowrap rounded-xl px-3 text-[15px] font-medium leading-none text-gray-700 transition-colors hover:bg-blue-50 hover:text-blue-600";

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 py-2 text-sm text-white">
        <div className="container mx-auto px-3 lg:px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <a href="tel:+919823888052" className="flex items-center gap-2">
                <Phone className="h-3 w-3" />
                <span className="hidden sm:inline">+91 9823888052
                </span>
              </a>
              <a
                href={buildSimpleMailto(SALES_EMAIL)}
                onClick={(event) => {
                  event.preventDefault();
                  openMailClient(buildSimpleMailto(SALES_EMAIL));
                }}
                className="flex items-center gap-2"
              >
                <Mail className="h-3 w-3" />
                <span className="hidden sm:inline">
                  {SALES_EMAIL}
                </span>
              </a>
            </div>
            <div className="text-xs text-blue-200 hidden sm:block">
              Trusted by 10,000+ enterprises • 50M+ transactions processed
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <header
        className={`sticky top-0 z-50 transition-all ${isScrolled
            ? "bg-white/95 shadow-lg border-b border-gray-100"
            : "bg-white/90"
          }`}
      >
        <nav className="container mx-auto max-w-[1340px] px-4 lg:px-6">
          <div className="flex h-[76px] items-center gap-2">

            {/* LOGO */}
            <Link
              to="/"
              className="flex items-center flex-shrink-0 mr-6"
            >
              <BrandLogo size="lg" showName={false} />
            </Link>

            {/* MENU */}
            <div className="hidden lg:flex items-center gap-2">
              <div
                className="relative"
                onMouseEnter={() => setActiveMenu("products")}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <button className={navLinkClass}>
                  Products <ChevronDown className="ml-1 h-4 w-4" />
                </button>
                <AnimatePresence>
                  {activeMenu === "products" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 top-full z-50 mt-2 w-[760px] overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl"
                    >
                      <div className="p-5">
                        <div className="grid grid-cols-2 gap-5">
                          {productsMenu.map((category) => (
                            <div
                              key={category.category}
                              className={
                                category.category === "Compliance & Regulatory"
                                  ? "col-span-2"
                                  : ""
                              }
                            >
                              <h4 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                                {category.category}
                              </h4>
                              <div
                                className={
                                  category.category === "Compliance & Regulatory"
                                    ? "grid grid-cols-3 gap-2"
                                    : "space-y-1.5"
                                }
                              >
                                {category.items.map((item) => (
                                  <Link
                                    key={item.name}
                                    to={item.path}
                                    className="group block rounded-xl p-2.5 transition-colors hover:bg-blue-50"
                                  >
                                    <div className="flex items-start gap-3">
                                      <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-blue-100 text-[11px] font-semibold text-blue-700">
                                        {item.icon}
                                      </div>
                                      <div className="min-w-0">
                                        <div className="mb-0.5 text-[15px] font-semibold text-gray-900 group-hover:text-blue-600">
                                          {item.name}
                                        </div>
                                        <div className="text-[13px] leading-snug text-gray-600">
                                          {item.desc}
                                        </div>
                                      </div>
                                    </div>
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div
                className="relative"
                onMouseEnter={() => setActiveMenu("solutions")}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <button className={navLinkClass}>
                  Solutions <ChevronDown className="ml-1 h-4 w-4" />
                </button>
                <AnimatePresence>
                  {activeMenu === "solutions" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 top-full z-50 mt-2 w-[500px] overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl"
                    >
                      <div className="grid grid-cols-2 gap-6 p-6">
                        {solutionsMenu.map((section) => (
                          <div key={section.title}>
                            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                              {section.title}
                            </h4>
                            <div className="space-y-1">
                              {section.items.map((item) => (
                                <Link
                                  key={item.name}
                                  to={item.path}
                                  className="block rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-blue-50 hover:text-blue-600"
                                >
                                  {item.name}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link to="/api-suite" className={navLinkClass}>
                eKYC API Suite
              </Link>

              <Link to="/pricing" className={navLinkClass}>
                Pricing
              </Link>

              <Link to="/resources" className={navLinkClass}>
                Resources
              </Link>

              <Link to="/about" className={navLinkClass}>
                Company
              </Link>
              <Link
                to="/contact"
                className={navLinkClass}
              >
                Contact Sales
              </Link>

            </div>

            {/* RIGHT SIDE */}
            <div className="hidden lg:flex items-center gap-4 ml-auto">

              <Link to="/contact">
                <Button className="h-11 px-5 text-[14px] bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
                  Sign Up for Free
                </Button>
              </Link>
            </div>

            {/* MOBILE */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 ml-auto"
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>

          </div>
        </nav>
      </header>
    </>
  );
}
