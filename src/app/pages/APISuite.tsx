import { Link } from "react-router";
import { Helmet } from "react-helmet";
import {
  ArrowRight,
  CheckCircle2,
  Shield,
  Zap,
  Fingerprint,
  Building2,
  CreditCard,
  Briefcase,
  Award,
  Eye,
  MapPin,
  Users,
  FileText,
  Phone,
  Mail,
  Lightbulb,
  Search,
  Bot,
  Lock,
  TrendingUp,
  Code2,
  Globe,
  Rocket,
  CheckCheck,
  Sparkles,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { motion } from "motion/react";
import { OptimizedImage } from "../components/utils";
import { AdvancedParticles, WaveAnimation, GradientOrbs } from "../components/AdvancedAnimations";

export function APISuite() {
  const marketplaceUrl = "https://api-marketplace-uat.sealsure.in";
  const apiCategories = [
    {
      category: "Identity Verification",
      icon: Fingerprint,
      tagline: "Instant Identity Authentication",
      description: "Comprehensive identity verification APIs for accurate authentication and fraud prevention",
      gradient: "from-blue-500 to-cyan-500",
      apis: [
        { name: "Aadhaar via DigiLocker", desc: "Secure Aadhaar verification through government DigiLocker" },
        { name: "Driving License Verification", desc: "Validate DL details with RTO database" },
        { name: "PAN Card Verification", desc: "Instant PAN validation with income tax records" },
        { name: "Passport Verification", desc: "Authenticate passport details with MEA database" },
        { name: "Voter ID Verification", desc: "Electoral roll validation for identity confirmation" },
        { name: "PAN Name DoB Match", desc: "Cross-verify PAN with name and date of birth" },
      ],
    },
    {
      category: "Utilities & Asset Verification",
      icon: Lightbulb,
      tagline: "Validate Credentials & Assets",
      description: "Verify utility connections, vehicle ownership, and residential information",
      gradient: "from-emerald-500 to-teal-500",
      apis: [
        { name: "Electricity Bill API", desc: "Validate electricity connection and address" },
        { name: "RC Verification", desc: "Vehicle registration certificate validation" },
        { name: "Stolen Vehicle Verification", desc: "Check vehicle against stolen databases" },
        { name: "Email Verification", desc: "Validate email authenticity and deliverability" },
        { name: "Tenant Registration", desc: "Verify tenant details with police records" },
      ],
    },
    {
      category: "Employment Verification",
      icon: Briefcase,
      tagline: "Workforce Screening",
      description: "Comprehensive employment verification to detect fraud and ensure hiring quality",
      gradient: "from-purple-500 to-pink-500",
      apis: [
        { name: "UAN Verification", desc: "Universal Account Number validation with EPFO" },
        { name: "EPFO Verification", desc: "Employee Provident Fund Organization records" },
        { name: "CV Validation", desc: "AI-powered resume authenticity check" },
        { name: "Dual Employment Check", desc: "Detect moonlighting and multiple employment" },
        { name: "Employment Default Check", desc: "Identify employment history gaps and defaults" },
        { name: "Social Media Check", desc: "Professional social media background screening" },
      ],
    },
    {
      category: "Entity & Business Verification",
      icon: Building2,
      tagline: "Corporate Validation",
      description: "Verify company registration, MSME status, and regulatory compliance",
      gradient: "from-orange-500 to-amber-500",
      apis: [
        { name: "DIN Verification", desc: "Director Identification Number validation" },
        { name: "Udyog Aadhaar", desc: "MSME registration verification" },
        { name: "TIN Search", desc: "Tax Identification Number lookup" },
        { name: "GSTIN Verification", desc: "GST registration and return filing status" },
        { name: "Udyog Aadhaar via Phone", desc: "Mobile-based MSME verification" },
      ],
    },
    {
      category: "Professional Credentials",
      icon: Award,
      tagline: "Licensed Professional Verification",
      description: "Authenticate professional licenses, certifications, and credentials",
      gradient: "from-indigo-500 to-blue-500",
      apis: [
        { name: "Insurance Agent Verification", desc: "IRDA license validation" },
        { name: "Nurses Verification", desc: "Nursing council registration check" },
        { name: "Medical Document Validation", desc: "Medical certificate authenticity" },
        { name: "Medical Opinion Validation", desc: "Doctor's opinion verification" },
        { name: "ICSI Verification", desc: "Company Secretary credential validation" },
      ],
    },
    {
      category: "Banking & Financial Intelligence",
      icon: CreditCard,
      tagline: "Financial Credibility Assessment",
      description: "Advanced financial verification and credit assessment tools",
      gradient: "from-rose-500 to-red-500",
      apis: [
        { name: "Bank Statement Analysis", desc: "AI-powered financial behavior analysis" },
        { name: "UPI Handle Verification", desc: "Validate UPI ID and account linking" },
        { name: "Experian Credit Report", desc: "Comprehensive credit history and score" },
        { name: "Address Verification", desc: "Physical address validation and confirmation" },
      ],
    },
    {
      category: "Fraud Detection & Risk Intelligence",
      icon: Eye,
      tagline: "AI-Powered Fraud Prevention",
      description: "Advanced fraud detection with liveness checks and global sanctions screening",
      gradient: "from-violet-500 to-purple-500",
      apis: [
        { name: "Face API Verification", desc: "Facial recognition and matching" },
        { name: "Liveness Check", desc: "Anti-spoofing biometric liveness detection" },
        { name: "Court Check", desc: "Criminal and civil court record search" },
        { name: "Defaulting Director Check", desc: "Director disqualification verification" },
        { name: "Global Sanctions Check", desc: "International watchlist and sanctions screening" },
      ],
    },
    {
      category: "Advanced Verification Services",
      icon: Bot,
      tagline: "AI-Enhanced Intelligence",
      description: "Next-generation verification powered by Agentic AI and continuous monitoring",
      gradient: "from-cyan-500 to-blue-500",
      apis: [
        { name: "Digital Hindsighting", desc: "Continuous re-verification and monitoring" },
        { name: "Video KYC", desc: "Compliant remote video-based verification" },
        { name: "Digital Address Verification", desc: "AI-powered address validation" },
        { name: "Agentic AI Risk Scoring", desc: "Automated risk assessment and decision-making" },
        { name: "Negative Image Search", desc: "Scan negative databases for flagged entities" },
        { name: "Field Verification Services", desc: "Physical verification at customer location" },
      ],
    },
  ];

  const features = [
    {
      icon: Rocket,
      title: "Lightning Fast",
      description: "Sub-500ms response times with auto-scaling infrastructure and 99.9% uptime guarantee",
    },
    {
      icon: Lock,
      title: "Enterprise Security",
      description: "Bank-grade encryption, HSM key storage, ISO 27001 and SOC 2 Type II certified",
    },
    {
      icon: Code2,
      title: "Developer Friendly",
      description: "RESTful JSON APIs, comprehensive SDKs for all major languages, and sandbox environment",
    },
    {
      icon: Globe,
      title: "Pan-India Coverage",
      description: "Integrated with UIDAI, state registrars, SHCIL, and 500+ authoritative data sources",
    },
    {
      icon: Bot,
      title: "AI-Powered Intelligence",
      description: "Machine learning algorithms for fraud detection, risk scoring, and automated decisions",
    },
    {
      icon: TrendingUp,
      title: "Scalable Architecture",
      description: "Handle millions of API calls per day with elastic scaling and high availability",
    },
  ];

  const useCases = [
    {
      title: "Customer Onboarding",
      description: "Complete KYC verification for instant customer onboarding with Video KYC, Aadhaar verification, and bank account validation",
      apis: "15+",
    },
    {
      title: "Employee Background Verification",
      description: "Comprehensive pre-employment screening including identity, education, employment history, and criminal records",
      apis: "20+",
    },
    {
      title: "Vendor Due Diligence",
      description: "Business entity verification, director checks, GST validation, and AML screening for third-party onboarding",
      apis: "12+",
    },
    {
      title: "Loan Underwriting",
      description: "Credit assessment with bank statement analysis, credit bureau reports, and financial intelligence",
      apis: "8+",
    },
  ];

  const stats = [
    { value: "100+", label: "API Endpoints", icon: Code2 },
    { value: "<500ms", label: "Response Time", icon: Zap },
    { value: "99.9%", label: "Uptime SLA", icon: Shield },
    { value: "500+", label: "Data Sources", icon: Globe },
  ];

  return (
    <>
      <Helmet>
        <title>eKyc API Suite - 100+ Verification APIs | Identity, Employment, Business, Fraud Detection | SealSure</title>
        <meta
          name="description"
          content="Comprehensive API suite for real-time verification - Identity verification, employment checks, business validation, banking APIs, professional credentials, fraud detection, and more. 100+ endpoints with sub-500ms response time."
        />
        <meta
          name="keywords"
          content="verification api, identity verification api, kyc api, employment verification api, business verification api, fraud detection api, pan verification, aadhaar verification, gstin api, bank statement analysis"
        />
        <link rel="canonical" href="https://sealsure.in/api-suite" />
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative flex min-h-[52vh] items-center overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 lg:min-h-[56vh]">
          <AdvancedParticles />
          <GradientOrbs />
          <WaveAnimation />

          <div className="container relative z-10 mx-auto px-4 py-8 lg:px-8 lg:py-10">
            <div className="max-w-5xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="mb-4 text-4xl font-bold leading-[1.05] lg:text-6xl">
                  <span className="text-white">100+ Verification</span>
                  <br />
                  <span className="text-white">
                    APIs at Your Fingertips
                  </span>
                </h1>

                <p className="mx-auto mb-5 max-w-4xl text-base leading-relaxed text-blue-100 lg:text-lg">
                  Real-time identity verification, employment screening, business validation, fraud detection, and financial intelligence. All powered by AI.
                </p>

                <div className="mb-5 flex flex-col justify-center gap-4 sm:flex-row">
                  <a href={marketplaceUrl} target="_blank" rel="noopener noreferrer">
                    <Button
                      size="lg"
                      className="group bg-white text-blue-600 hover:bg-blue-50 rounded-2xl text-base lg:text-lg px-8 py-6 shadow-2xl transform hover:scale-105 transition-all"
                    >
                      Start Integration
                      <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </a>
                  <a href={marketplaceUrl} target="_blank" rel="noopener noreferrer">
                    <Button
                      size="lg"
                      className="bg-white text-blue-600 hover:bg-blue-50 rounded-2xl text-base lg:text-lg px-8 py-6 shadow-2xl transform hover:scale-105 transition-all"
                    >
                      View Documentation
                    </Button>
                  </a>
                </div>

                <div className="flex flex-wrap justify-center gap-4 lg:gap-5">
                  {[
                    { icon: CheckCircle2, text: "Free Sandbox" },
                    { icon: Rocket, text: "Instant Setup" },
                    { icon: Shield, text: "Enterprise Ready" },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <item.icon className="w-5 h-5 text-emerald-400" />
                      <span className="text-blue-100 font-medium">{item.text}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-b bg-white py-10 lg:py-12">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="mb-3 flex justify-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center transform hover:scale-110 transition-transform">
                      <stat.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="mb-2 text-4xl font-bold text-gray-900 lg:text-5xl">{stat.value}</div>
                  <div className="text-gray-600 font-semibold">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* API Categories */}
        <section className="pt-4 pb-8 lg:pt-6 lg:pb-10 bg-gradient-to-br from-gray-50 to-blue-50/50">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-6"
            >
              <h2 className="text-2xl lg:text-4xl font-bold mb-3">
                Complete Verification Ecosystem
              </h2>
              <p className="text-base lg:text-lg text-gray-600 max-w-4xl mx-auto">
                Modular APIs designed for every verification need
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-4 lg:gap-5">
              {apiCategories.map((category, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="group p-5 lg:p-6 h-full hover:shadow-2xl transition-all duration-300 border-2 hover:border-blue-200 relative overflow-hidden">
                    <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${category.gradient} opacity-5 rounded-full blur-3xl group-hover:opacity-10 transition-opacity`}></div>
                    
                    <div className="relative z-10">
                      <div className="flex items-start gap-3 mb-4">
                        <div className={`w-12 h-12 bg-gradient-to-br ${category.gradient} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg`}>
                          <category.icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg lg:text-xl font-bold mb-1 group-hover:text-blue-600 transition-colors">
                            {category.category}
                          </h3>
                          <p className="text-xs lg:text-sm text-blue-600 font-semibold">{category.tagline}</p>
                        </div>
                      </div>

                      <p className="text-gray-600 mb-4 leading-relaxed text-sm">{category.description}</p>

                      <div className="space-y-2">
                        {category.apis.map((api, idx) => (
                          <div key={idx} className="flex items-start gap-3 p-2 bg-white rounded-lg border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all">
                            <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <div className="flex-1">
                              <div className="font-semibold text-gray-900 text-sm">{api.name}</div>
                              <div className="text-xs text-gray-600 leading-snug">{api.desc}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="pt-0 pb-8 lg:pt-1 lg:pb-10 bg-white">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-6"
            >
              <h2 className="text-2xl lg:text-4xl font-bold mb-3">
                Built for Developers & Enterprises
              </h2>
              <p className="text-base lg:text-lg text-gray-600 max-w-4xl mx-auto">
                Production-ready APIs with enterprise-grade reliability
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-5 lg:p-6 h-full hover:shadow-xl transition-all border-2 hover:border-purple-200 group">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-lg">
                      <feature.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-base lg:text-lg font-bold mb-2 group-hover:text-purple-600 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="pt-3 pb-10 lg:pt-4 lg:pb-12 bg-gradient-to-br from-gray-50 to-blue-50/50">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">
                Solutions for Every Scenario
              </h2>
              <p className="text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto">
                Pre-built API combinations for common workflows
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-5 lg:gap-6">
              {useCases.map((useCase, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-6 lg:p-7 h-full hover:shadow-xl transition-all border-2 hover:border-emerald-200 group">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-xl lg:text-2xl font-bold group-hover:text-emerald-600 transition-colors">
                        {useCase.title}
                      </h3>
                      <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 text-sm">
                        {useCase.apis} APIs
                      </Badge>
                    </div>
                    <p className="text-sm lg:text-base text-gray-600 leading-relaxed">{useCase.description}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 lg:py-14 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white relative overflow-hidden">
          <GradientOrbs />
          <WaveAnimation />

          <div className="container mx-auto px-4 lg:px-8 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-5xl font-bold mb-4">
                Start Building with SealSure APIs
              </h2>
              <p className="text-base lg:text-xl text-blue-100 mb-6 max-w-4xl mx-auto">
                Get API access in minutes with sandbox access, comprehensive documentation, and expert support.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <a href={marketplaceUrl} target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    className="bg-white text-blue-600 hover:bg-blue-50 rounded-2xl text-base lg:text-lg px-8 py-5 shadow-2xl transform hover:scale-105 transition-all"
                  >
                    Get API Keys <ArrowRight className="ml-2 w-6 h-6" />
                  </Button>
                </a>
                <Link to="/contact?intent=sales&product=api#contact-form">
                  <Button
                    size="lg"
                    variant="outline"
                    className="!border-2 !border-white/60 !bg-transparent !text-white hover:!bg-slate-900/20 hover:!text-white backdrop-blur-sm rounded-2xl text-base lg:text-lg px-8 py-5 shadow-xl"
                  >
                    Talk to Sales
                  </Button>
                </Link>
              </div>

              <div className="flex flex-wrap justify-center gap-5 text-blue-100 text-sm lg:text-lg">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-cyan-300" />
                  <span>Free Sandbox Environment</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-cyan-300" />
                  <span>No Credit Card Required</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-cyan-300" />
                  <span>24/7 Developer Support</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
}
