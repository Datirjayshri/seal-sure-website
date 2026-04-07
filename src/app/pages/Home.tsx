import { Link } from "react-router";
import { Helmet } from "react-helmet";
import {
  ArrowRight,
  CheckCircle2,
  Shield,
  Zap,
  Users,
  Award,
  Play,
  FileCheck,
  Fingerprint,
  FileText,
  Bell,
  Code2,
  Lock,
  BarChart3,
  Building2,
  Sparkles,
  TrendingUp,
  Globe,
  Database,
  CloudCog,
  UserCheck,
  Search,
  Video,
  MapPin,
  CreditCard,
  Briefcase,
  GraduationCap,
  HeartPulse,
  Gamepad2,
  Factory,
  Monitor,
  Plane,
  ShoppingBag,
  Package,
  Phone,
  Eye,
  Bot,
  Layers,
  CheckCheck,
  BadgeCheck,
  ScanFace,
  FileBadge,
  Workflow,
  CircuitBoard,
  Rocket,
  Target,
  Cpu,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { motion } from "motion/react";
import { OptimizedImage, ClientLogosGrid } from "../components/utils";
import { AdvancedParticles, WaveAnimation, GradientOrbs, FloatingCard, AnimatedTitle } from "../components/AdvancedAnimations";

export function Home() {
  const marketplaceUrl = "https://api-marketplace-uat.sealsure.in";
  const solutions = [
    {
      icon: Shield,
      title: "Risk & Compliance",
      product: "enterprise",
      tagline: "Secure Operations",
      description: "End-to-end third-party risk management including vendor onboarding, distributor due diligence, AML screening, negative image search, and field verification services",
      features: ["Vendor Risk Management", "Distributor Onboarding", "Business Due Diligence", "AML Screening", "Negative Image Search", "Field Verification"],
      gradient: "from-purple-600 via-purple-500 to-pink-500",
      image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1200&q=80",
      stats: { value: "5K+", label: "Vendors Verified" },
    },
    {
      icon: Database,
      title: "Financial Intelligence",
      product: "kyc",
      tagline: "Data-Driven Decisions",
      description: "Advanced KYC solutions with video verification, digital address validation, business intelligence reports, negative data repository, digital underwriting, and bank statement analysis",
      features: ["KYC & Video KYC", "Digital Address Verification", "Business Intelligence", "Negative Data Repository", "Digital Underwriting", "Bank Statement Analysis"],
      gradient: "from-emerald-600 via-teal-500 to-cyan-500",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1200&q=80",
      stats: { value: "99.2%", label: "Accuracy Rate" },
    },
    {
      icon: Zap,
      title: "Instant eKYC API Suite",
      product: "api",
      tagline: "Real-Time Verification",
      description: "50+ verification APIs covering identity, employment, business entities, banking, professional credentials, fraud detection, and utilities - all with sub-second response times",
      features: ["Identity Verification", "Employment Checks", "Entity Validation", "Banking APIs", "Fraud Detection", "Professional Verification"],
      gradient: "from-orange-600 via-amber-500 to-yellow-500",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80",
      stats: { value: "50+", label: "API Endpoints" },
    },
  ];

  const coreProducts = [
    {
      title: "eSign Platform",
      description: "Aadhaar-based and DSC-enabled digital signatures with complete legal validity for instant document execution",
      icon: FileCheck,
      features: ["Multi-party Workflows", "Aadhaar Integration", "Audit Trails", "Bulk Signing"],
    },
    {
      title: "e-Stamp Services",
      description: "E-Stamp management system across all Indian states handling Traditional, E-Stamps, and SHCIL stamps with 640,000+ cases processed",
      icon: FileText,
      features: ["21 States Coverage", "Multiple Stamp Types", "3.5M+ Stamps Processed"],
    },
    {
      title: "eKYC API Suite",
      description: "Comprehensive 50+ verification APIs for identity, business, banking, and fraud detection with real-time responses",
      icon: Code2,
      features: ["Real-time Verification", "Easy Integration", "Sandbox Environment", "Comprehensive Documentation"],
    },
  ];

  const clientLogos = [
    { name: "Bajaj", logoUrl: "/assets/logos/clients/bajaj.avif" },
    { name: "IREP", logoUrl: "/assets/logos/clients/IREP.webp" },
    { name: "IIFL", logoUrl: "/assets/logos/clients/iifl.png" },
    { name: "Ageas Life", logoUrl: "/assets/logos/clients/AGEAS.png" },
    { name: "Sakal", logoUrl: "/assets/logos/clients/images.png" },
  ];

  const industries = [
    { name: "Banking & Financial Services", image: "https://images.unsplash.com/photo-1541354329998-f4d9a9f9297f?w=400&q=80", color: "from-blue-500 to-blue-600", slug: "banking" },
    // { name: "Healthcare & Pharma", image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&q=80", color: "from-red-500 to-pink-600", slug: "healthcare" },
    { name: "Online Gaming", image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&q=80", color: "from-purple-500 to-purple-600", slug: "gaming" },
    { name: "Education", image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=400&q=80", color: "from-amber-500 to-orange-600", slug: "education" },
    { name: "Manufacturing", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&q=80", color: "from-slate-500 to-gray-600", slug: "manufacturing" },
    { name: "IT/ITeS", image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&q=80", color: "from-indigo-500 to-blue-600", slug: "it-ites" },
    { name: "Insurance", image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&q=80", color: "from-green-500 to-emerald-600", slug: "insurance" },
    { name: "Travel & Hospitality", image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&q=80", color: "from-cyan-500 to-blue-600", slug: "travel" },
    { name: "Staffing & Recruitment", image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&q=80", color: "from-pink-500 to-rose-600", slug: "staffing" },
    { name: "Telecom", image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&q=80", color: "from-violet-500 to-purple-600", slug: "telecom" },
    { name: "E-commerce & Retail", image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=400&q=80", color: "from-orange-500 to-amber-600", slug: "ecommerce" },
    { name: "FMCG/FMCD", image: "https://images.unsplash.com/photo-1601598851547-4302969d0614?w=400&q=80", color: "from-teal-500 to-cyan-600", slug: "fmcg" },
  ];

  const stats = [
    { value: "50M+", label: "Verifications Completed", icon: CheckCheck, color: "from-blue-500 to-cyan-500" },
    { value: "99.9%", label: "System Uptime", icon: Zap, color: "from-purple-500 to-pink-500" },
    { value: "10K+", label: "Enterprise Clients", icon: Building2, color: "from-emerald-500 to-teal-500" },
    { value: "<500ms", label: "API Response Time", icon: Rocket, color: "from-orange-500 to-amber-500" },
  ];

  const whyChooseUs = [
    {
      icon: Cpu,
      title: "AI-Powered Intelligence",
      description: "Advanced machine learning algorithms for automated fraud detection and risk assessment",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-grade encryption with ISO 27001 and SOC 2 Type II certifications",
    },
    {
      icon: Rocket,
      title: "Lightning Fast",
      description: "Sub-500ms API responses with 99.9% uptime guarantee and auto-scaling infrastructure",
    },
    {
      icon: Globe,
      title: "Pan-India Coverage",
      description: "Seamless integration with UIDAI, SHCIL, state registrars, and 500+ data sources",
    },
    {
      icon: Code2,
      title: "Developer First",
      description: "RESTful APIs, comprehensive SDKs, sandbox environment, and detailed documentation",
    },
    {
      icon: Workflow,
      title: "Modular Architecture",
      description: "Pick and integrate only what you need with flexible, scalable API modules",
    },
  ];

  return (
    <>
      <Helmet>
        <title>SealSure - Digital Verification & Compliance Platform | eSign, KYC, e-Stamp, eKyc API Suite</title>
        <meta
          name="description"
          content="SealSure by Contisoft Technologies offers KYC/AML verification, risk & compliance management, eSign, e-Stamp services, and 50+ verification APIs. Trusted by Bajaj, IIFL, and enterprises across India."
        />
        <meta
          name="keywords"
          content="kyc verification india, esign india, e-stamp services, aml screening, identity verification api, fraud detection, compliance management, background verification, digital signature, stamp duty online, video kyc, vendor onboarding, banking apis"
        />
        <link rel="canonical" href="https://sealsure.in" />
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative flex min-h-[calc(100vh-7rem)] items-center overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950">
          <AdvancedParticles />
          <GradientOrbs />
          <WaveAnimation />

          <div className="container relative z-10 mx-auto px-4 py-10 lg:px-8 lg:py-12">
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
              {/* Left Content */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mb-5 inline-flex items-center gap-3 rounded-full border border-white/20 bg-gradient-to-r from-blue-500/20 to-purple-500/20 px-6 py-3 backdrop-blur-xl"
                >
                  <Sparkles className="w-5 h-5 text-yellow-400 animate-pulse" />
                  <span className="text-white font-semibold">Trusted by 10,000+ Enterprises</span>
                  <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                    AI Powered
                  </Badge>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mb-4 text-4xl font-bold leading-[1.1] lg:text-5xl"
                >
                  <span className="text-white">India's Most Trusted</span>
                  <br />
                  <span className="text-white">
                    Verification Platform
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mb-5 max-w-3xl text-xl leading-relaxed text-blue-100 lg:text-2xl"
                >
                  Complete KYC/AML verification, risk & compliance management, eSign, e-Stamp services, and 50+ instant verification APIs. Make smarter decisions with AI-powered intelligence.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mb-5 flex flex-col gap-4 sm:flex-row"
                >
                  <a href={marketplaceUrl} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                    <Button
                      size="lg"
                      className="group h-13 w-full min-w-[190px] rounded-2xl bg-white px-6 text-base text-blue-600 shadow-2xl transition-all hover:scale-105 hover:bg-blue-50 sm:w-auto"
                    >
                      Sign Up for Free
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </a>
                  <Link to="/contact?intent=demo&product=enterprise#contact-form" className="w-full sm:w-auto">
                    <Button
                      size="lg"
                      className="h-13 w-full min-w-[190px] rounded-2xl bg-white px-6 text-base text-blue-600 shadow-2xl transition-all hover:scale-105 hover:bg-blue-50 sm:w-auto"
                    >
                      <Play className="mr-2 h-5 w-5" />
                      Watch Demo
                    </Button>
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-wrap gap-5"
                >
                  {[
                    { icon: Shield, text: "ISO 27001 Certified" },
                    { icon: Zap, text: "24/7 Support" },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <item.icon className="w-5 h-5 text-emerald-400" />
                      <span className="text-blue-100 font-medium">{item.text}</span>
                    </div>
                  ))}
                </motion.div>
              </motion.div>

              {/* Right Visual */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative hidden lg:block"
              >
                <div className="relative">
                  {/* Glowing effect */}
                  <div className="absolute -inset-8 bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 rounded-3xl opacity-30 blur-3xl animate-pulse"></div>
                  
                  {/* Main image */}
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/20 backdrop-blur-sm">
                    <OptimizedImage
                      src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80"
                      alt="Digital verification dashboard"
                      className="w-full h-auto"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-transparent to-transparent"></div>
                  </div>

                  {/* Floating stats cards */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="absolute -bottom-3 -left-3 rounded-2xl border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur-xl"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                        <CheckCircle2 className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-white">50M+</div>
                        <div className="text-sm text-blue-200">Verifications</div>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 }}
                    className="absolute -right-3 -top-3 rounded-2xl border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur-xl"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl flex items-center justify-center">
                        <Zap className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-white">99.9%</div>
                        <div className="text-sm text-blue-200">Uptime</div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Client Logos */}
        <section className="overflow-hidden border-b bg-gradient-to-r from-blue-50 via-white to-purple-50 py-10 lg:py-12">
          <div className="container mx-auto px-4 lg:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8 text-center"
            >
              <p className="mb-4 text-2xl font-semibold text-gray-700 lg:text-3xl">Trusted by India's Leading Enterprises</p>
            </motion.div>
            
            {/* Client logos grid */}
            <ClientLogosGrid logos={clientLogos} />
          </div>
        </section>

        {/* Stats Section */}
        <section className="relative overflow-hidden bg-white py-12 lg:py-14">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]"></div>
          <div className="container relative z-10 mx-auto px-4 lg:px-6">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:gap-10 xl:grid-cols-4 xl:gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group px-2 text-center md:px-3"
                >
                  <div className="mb-5 flex justify-center">
                    <div className={`flex h-20 w-20 items-center justify-center rounded-[28px] bg-gradient-to-br ${stat.color} shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-3xl`}>
                      <stat.icon className="h-10 w-10 text-white" />
                    </div>
                  </div>
                  <div className="mb-3 whitespace-nowrap bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-5xl font-bold text-transparent md:text-6xl">
                    {stat.value}
                  </div>
                  <div className="whitespace-nowrap text-lg font-semibold text-gray-600 md:text-xl">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Solutions Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-blue-50/50 py-5 lg:py-7">
          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-5 text-center"
            >
              <h2 className="mb-4 text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
                Everything You Need in One Platform
              </h2>
              <p className="mx-auto max-w-3xl text-base leading-relaxed text-gray-600 lg:text-lg">
                Comprehensive verification and compliance solutions powered by AI
              </p>
            </motion.div>

            <div className="space-y-10 lg:space-y-14">
              {solutions.map((solution, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  viewport={{ once: true }}
                  className="grid items-center gap-5 lg:grid-cols-[minmax(320px,0.82fr)_minmax(0,1fr)] lg:gap-6"
                >
                  {/* Image */}
                  <div className={index === 1 ? "lg:order-2" : "lg:order-1"}>
                    <div className="relative group">
                      <div className={`absolute -inset-3 bg-gradient-to-r ${solution.gradient} opacity-20 rounded-3xl blur-2xl group-hover:opacity-30 transition-opacity`}></div>
                      <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                        <OptimizedImage
                          src={solution.image}
                          alt={solution.title}
                          className={`h-[250px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[300px] lg:h-[360px] ${index === 1 ? "object-right" : "object-left"}`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                        
                        {/* Stat overlay */}
                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-xl sm:p-5">
                            <div className="flex items-center justify-between">
                              <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${solution.gradient} sm:h-16 sm:w-16`}>
                                <solution.icon className="h-7 w-7 text-white sm:h-8 sm:w-8" />
                              </div>
                              <div className="text-right">
                                <div className="mb-1 text-3xl font-bold text-white sm:text-4xl">{solution.stats.value}</div>
                                <div className="text-sm text-blue-100 sm:text-base">{solution.stats.label}</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`max-w-md ${index === 1 ? "lg:order-1" : "lg:order-2"}`}>
                    <div className={`mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${solution.gradient} px-4 py-2.5 text-slate-950 shadow-sm`}>
                      <solution.icon className="h-4 w-4" />
                      <span className="font-semibold">{solution.tagline}</span>
                    </div>

                    <h3 className="mb-3 text-xl font-bold tracking-tight text-slate-950 lg:text-3xl">
                      {solution.title}
                    </h3>
                    <p className="mb-4 text-sm leading-relaxed text-slate-600 lg:text-base">
                      {solution.description}
                    </p>

                    <div className="mb-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {solution.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex min-h-[62px] items-center gap-2.5 rounded-xl border border-slate-100 bg-white px-3.5 py-2.5 shadow-sm transition-all hover:border-blue-200 hover:shadow-lg"
                        >
                          <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-green-500" />
                          <span className="text-sm font-medium text-slate-700">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Link to={`/contact?intent=sales&product=${solution.product}#contact-form`}>
                      <Button
                        size="lg"
                        className={`group rounded-2xl bg-gradient-to-r ${solution.gradient} px-6 py-4 text-base transition-all hover:shadow-2xl`}
                      >
                        Explore Solution
                        <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </Link>
                  </div>

                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Products */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 py-4 text-white lg:py-6">
          <AdvancedParticles />
          <WaveAnimation />
          
          <div className="container relative z-10 mx-auto px-4 lg:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6 text-center"
            >
              <h2 className="mb-3 text-2xl font-bold sm:text-3xl lg:text-4xl">
                Powered by Innovation
              </h2>
              <p className="mx-auto max-w-3xl text-base text-blue-100 lg:text-lg">
                Industry-leading products for complete digital transformation
              </p>
            </motion.div>

            <div className="grid gap-5 md:grid-cols-3">
              {coreProducts.map((product, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <Card className="group h-full border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-all duration-500 hover:border-white/30 hover:bg-white/10">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                      <product.icon className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="mb-3 text-xl font-bold text-white transition-colors group-hover:text-cyan-400 lg:text-2xl">
                      {product.title}
                    </h3>
                    <p className="mb-5 text-sm leading-relaxed text-blue-100 lg:text-base">{product.description}</p>
                    
                    <div className="space-y-2">
                      {product.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                          <span className="text-sm text-blue-200">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="bg-white py-8 lg:py-10">
          <div className="container mx-auto px-4 lg:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8 text-center"
            >
              <h2 className="mb-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
                Built for Enterprise Excellence
              </h2>
              <p className="mx-auto max-w-3xl text-lg text-gray-600 lg:text-xl">
                The platform trusted by India's leading organizations
              </p>
            </motion.div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {whyChooseUs.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="group relative h-full overflow-hidden border-2 p-6 transition-all duration-300 hover:border-blue-200 hover:shadow-2xl">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
                    <div className="relative">
                      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                        <item.icon className="h-7 w-7 text-white" />
                      </div>
                      <h3 className="mb-3 text-xl font-bold transition-colors group-hover:text-blue-600 lg:text-2xl">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-gray-600 lg:text-base">{item.description}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Industries */}
        <section className="bg-gradient-to-br from-gray-50 to-blue-50/50 py-3 lg:py-4">
          <div className="container mx-auto px-4 lg:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-3 text-center"
            >
              <h2 className="mb-2 text-xl font-bold sm:text-2xl lg:text-3xl">
                Trusted Across Sectors
              </h2>
              <p className="mx-auto max-w-2xl text-xs text-gray-600 lg:text-sm">
                Delivering specialized solutions for every industry vertical
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4">
              {industries.map((industry, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <Link to={`/contact?industry=${industry.slug}`}>
                    <Card className="group cursor-pointer overflow-hidden border bg-white p-0 transition-all duration-300 hover:border-blue-200 hover:shadow-lg">
                      <div className="relative h-20 overflow-hidden md:h-24">
                        <OptimizedImage
                          src={industry.image}
                          alt={industry.name}
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className={`absolute inset-0 bg-gradient-to-br ${industry.color} opacity-60 group-hover:opacity-40 transition-opacity`}></div>
                      </div>
                      <div className="p-2.5 text-center">
                        <h3 className="text-xs font-semibold text-gray-800 transition-colors group-hover:text-blue-600 md:text-sm">
                          {industry.name}
                        </h3>
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-blue-400 via-indigo-400 to-purple-400 text-white relative overflow-hidden">
          <GradientOrbs />
          <WaveAnimation />
          
          <div className="container mx-auto px-4 lg:px-8 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl lg:text-7xl font-bold mb-8">
                Ready to Transform Your Business?
              </h2>
              <p className="text-2xl text-blue-100 mb-10 max-w-4xl mx-auto leading-relaxed">
                Join 10,000+ enterprises using SealSure for secure verification and compliance
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center mb-10">
                <a href={marketplaceUrl} target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    className="group bg-white text-blue-600 hover:bg-blue-50 rounded-2xl text-xl px-16 py-8 shadow-2xl transform hover:scale-105 transition-all"
                  >
                    Get Started Today
                    <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </a>
                <Link to="/contact?intent=demo#contact-form">
                  <Button
                    size="lg"
                    className="bg-white text-blue-600 hover:bg-blue-50 rounded-2xl text-xl px-16 py-8 shadow-2xl transform hover:scale-105 transition-all"
                  >
                    <Play className="mr-2 w-6 h-6" />
                    Schedule Demo
                  </Button>
                </Link>
              </div>

              <div className="flex flex-wrap justify-center gap-8 text-blue-100 text-lg">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-400" />
                  <span>No Setup Fees</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-400" />
                  <span>24/7 Expert Support</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-400" />
                  <span>Dedicated Account Manager</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
}
