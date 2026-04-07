import { Link } from "react-router";
import { Helmet } from "react-helmet";
import {
  ArrowRight,
  CheckCircle2,
  Shield,
  Zap,
  Users,
  FileCheck,
  Smartphone,
  Lock,
  Clock,
  Eye,
  RefreshCw,
  Code,
  Globe,
  BarChart3,
  FileText,
  Layers,
  CheckCheck,
  PlayCircle,
  Download,
  Upload,
  Award,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { motion } from "motion/react";
import { OptimizedImage } from "../components/utils";
import { AdvancedParticles, WaveAnimation, GradientOrbs } from "../components/AdvancedAnimations";

export function ESign() {
  const marketplaceUrl = "https://api-marketplace-uat.sealsure.in";
  const features = [
    {
      icon: Smartphone,
      title: "Aadhaar-Based Signing",
      description: "One-time password authentication through UIDAI infrastructure for instant verification",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Lock,
      title: "DSC Integration",
      description: "USB token and PKI certificate support with hardware security module backing",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Users,
      title: "Flexible Workflows",
      description: "Sequential and parallel signing patterns with custom routing logic",
      gradient: "from-emerald-500 to-teal-500",
    },
    {
      icon: Eye,
      title: "Comprehensive Audit",
      description: "Immutable audit trails with cryptographic timestamps and signer metadata",
      gradient: "from-orange-500 to-amber-500",
    },
    {
      icon: Clock,
      title: "Real-Time Updates",
      description: "Instant webhook notifications for all signature events and status changes",
      gradient: "from-indigo-500 to-purple-500",
    },
    {
      icon: RefreshCw,
      title: "Bulk Operations",
      description: "Process thousands of documents concurrently with batch API endpoints",
      gradient: "from-rose-500 to-red-500",
    },
  ];

  const useCases = [
    {
      title: "Financial Services",
      description: "Loan documentation, account opening forms, investment agreements, insurance policies",
      industries: "Banking • NBFC • Insurance • Wealth Management",
      icon: BarChart3,
    },
    {
      title: "Real Estate Sector",
      description: "Property sale agreements, lease contracts, NOC documents, power of attorney",
      industries: "Developers • Brokers • PropTech • REITs",
      icon: FileText,
    },
    {
      title: "Human Resources",
      description: "Employment contracts, offer letters, NDAs, performance reviews, exit formalities",
      industries: "Enterprises • Staffing • Payroll • HR Tech",
      icon: Users,
    },
    {
      title: "Healthcare",
      description: "Patient consent forms, treatment authorizations, medical records, prescriptions",
      industries: "Hospitals • Clinics • Pharma • HealthTech",
      icon: Shield,
    },
  ];

  const apiFeatures = [
    "RESTful JSON APIs with OAuth 2.0 authentication",
    "Native SDKs for Node.js, Python, Java, PHP, Ruby",
    "Real-time webhook notifications for all events",
    "Full-featured sandbox environment",
    "Sub-500ms average response time",
    "99.9% uptime with SLA guarantee",
  ];

  const compliancePoints = [
    { label: "IT Act 2000 Section 3A", icon: CheckCheck },
    { label: "CCA Guidelines", icon: Shield },
    { label: "ISO 27001 Certified", icon: Award },
    { label: "SOC 2 Type II", icon: Lock },
  ];

  const workflow = [
    {
      step: "01",
      title: "Document Upload",
      description: "Submit PDF documents via API or dashboard interface",
      icon: Upload,
    },
    {
      step: "02",
      title: "Signer Configuration",
      description: "Define signers, authentication methods, and signing sequence",
      icon: Users,
    },
    {
      step: "03",
      title: "Signature Collection",
      description: "Signers authenticate and apply digital signatures",
      icon: FileCheck,
    },
    {
      step: "04",
      title: "Delivery",
      description: "Download signed documents with certificates and audit trails",
      icon: Download,
    },
  ];

  return (
    <>
      <Helmet>
        <title>eSign Solutions - Digital Signature Platform | Aadhaar & DSC Based | SealSure</title>
        <meta
          name="description"
          content="Enterprise electronic signature platform with Aadhaar OTP and DSC support. IT Act 2000 compliant digital signatures with complete audit trails. Fast API integration for businesses."
        />
        <meta
          name="keywords"
          content="esign, digital signature india, aadhaar esign, electronic signature, dsc, digital signature certificate, esign api, document signing platform"
        />
        <link rel="canonical" href="https://sealsure.in/esign" />
      </Helmet>

      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 py-5 lg:py-8 text-white">
          <AdvancedParticles />
          <GradientOrbs />
          <WaveAnimation />
          
          <div className="container relative z-10 mx-auto px-4 lg:px-6">
            <div className="grid items-center gap-5 lg:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Badge className="mb-3 border-white/20 bg-gradient-to-r from-blue-500/20 to-purple-500/20 px-6 py-4.5 text-sm text-white backdrop-blur-xl">
                  Electronic Signature Platform
                </Badge>
                
                <h1 className="mb-3 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                  Digital Signatures Made Simple
                </h1>
                
                <p className="mb-5 text-lg leading-relaxed text-slate-200 lg:text-xl">
                  Legally binding electronic signatures powered by Aadhaar and DSC. Complete API platform for instant document execution.
                </p>
                
                <div className="mb-5 flex flex-col gap-4 sm:flex-row">
                  <a href={marketplaceUrl} target="_blank" rel="noopener noreferrer">
                    <Button
                      size="lg"
                      className="h-12 w-full rounded-2xl bg-white px-5 text-sm lg:text-base text-blue-600 shadow-2xl hover:bg-blue-50 sm:w-auto"
                    >
                      Start Integration <ArrowRight className="ml-2" />
                    </Button>
                  </a>
                  <Link to="/contact?intent=demo&product=esign#contact-form">
                    <Button
                      size="lg"
                      className="h-12 w-full rounded-2xl bg-white px-5 text-sm lg:text-base text-blue-600 shadow-2xl hover:bg-blue-50 sm:w-auto"
                    >
                      <PlayCircle className="mr-2" /> Watch Demo
                    </Button>
                  </Link>
                </div>

                <div className="flex flex-wrap gap-4">
                  {compliancePoints.map((item, index) => (
                    <div key={index} className="flex items-center gap-2 text-blue-100">
                      <item.icon className="w-5 h-5 text-green-400" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="hidden lg:block"
              >
                <div className="relative">
                  <div className="absolute -inset-3 rounded-3xl bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 opacity-30 blur-3xl animate-pulse"></div>
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/20">
                    <OptimizedImage
                      src="https://images.unsplash.com/photo-1670852714979-f73d21652a83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBzaWduaW5nJTIwZGlnaXRhbCUyMGNvbnRyYWN0JTIwdGFibGV0fGVufDF8fHx8MTc3NDUyMTU2MXww&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="Digital document signing"
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="border-b bg-white py-8 lg:py-9">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-2 gap-6 text-center lg:grid-cols-4 lg:gap-8">
              {[
                { value: "30 sec", label: "Avg Signing Time" },
                { value: "100%", label: "Legal Validity" },
                { value: "25M+", label: "Documents Signed" },
                { value: "API First", label: "Integration" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="text-4xl font-bold text-blue-600 mb-2">{stat.value}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-gradient-to-br from-gray-50 to-blue-50/30 py-7 lg:py-8">
          <div className="container mx-auto px-4 lg:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-4 text-center"
            >
              <h2 className="mb-3 text-[3rem] font-bold lg:text-[3rem]">
                How Electronic Signing Works
              </h2>
              <p className="mx-auto max-w-3xl text-lg text-gray-600">
                Four simple steps to execute legally valid digital signatures
              </p>
            </motion.div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {workflow.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-6 text-center h-full hover:shadow-xl transition-all border-2 hover:border-blue-200">
                    <div className="relative inline-flex w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl items-center justify-center mx-auto mb-6 shadow-lg">
                      <item.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-sm font-bold text-blue-600 mb-2">STEP {item.step}</div>
                    <h3 className="text-lg font-bold mb-3">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-white py-6 lg:py-7">
          <div className="container mx-auto px-4 lg:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-5 text-center"
            >
              <h2 className="mb-3 text-[2.3rem] font-bold lg:text-[2.8rem]">
                Enterprise-Grade Capabilities
              </h2>
              <p className="mx-auto max-w-3xl text-lg text-gray-600">
                Comprehensive features designed for business needs
              </p>
            </motion.div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="group h-full border-2 p-5 transition-all duration-300 hover:border-blue-200 hover:shadow-xl">
                    <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.gradient} shadow-lg transition-transform group-hover:scale-110`}>
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="mb-2 text-base font-bold lg:text-lg">{feature.title}</h3>
                    <p className="text-sm leading-relaxed text-gray-600">{feature.description}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="bg-gradient-to-br from-gray-50 to-blue-50/30 pt-0 pb-8 lg:pb-10">
          <div className="container mx-auto px-4 lg:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-6 text-center"
            >
              <h2 className="mb-4 text-4xl font-bold lg:text-5xl">
                Solutions for Every Industry
              </h2>
              <p className="mx-auto max-w-3xl text-lg text-gray-600">
                Tailored digital signature solutions across sectors
              </p>
            </motion.div>

            <div className="grid gap-6 md:grid-cols-2">
              {useCases.map((useCase, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="group h-full border-2 p-6 transition-all hover:border-emerald-200 hover:shadow-xl">
                    <div className="mb-5 flex items-start gap-4">
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 transition-transform group-hover:scale-110">
                        <useCase.icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="mb-3 text-xl font-bold">{useCase.title}</h3>
                        <p className="mb-4 text-sm leading-relaxed text-gray-600 lg:text-base">{useCase.description}</p>
                        <div className="text-sm text-emerald-600 font-semibold">{useCase.industries}</div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* API Section */}
        <section className="relative overflow-hidden bg-white py-8 lg:py-9">
          <div className="container relative z-10 mx-auto px-4 lg:px-6">
            <div className="grid items-center gap-6 lg:grid-cols-[1.05fr_1.2fr] lg:gap-8">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="mb-3 text-4xl font-bold text-slate-900 lg:text-5xl">
                  Built for Developers
                </h2>
                
                <p className="mb-5 text-lg leading-relaxed text-slate-600 lg:text-xl">
                  RESTful APIs with comprehensive documentation, SDKs, and sandbox environment
                </p>

                <div className="mb-6 space-y-3.5">
                  {apiFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-600">
                        <CheckCircle2 className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-slate-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <a href={marketplaceUrl} target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    className="rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-8 py-5 text-white shadow-lg shadow-blue-500/20 hover:opacity-95"
                  >
                    <Code className="mr-2" /> View Documentation
                  </Button>
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="hidden lg:block"
              >
                <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_30px_80px_-35px_rgba(59,130,246,0.35)]">
                  <OptimizedImage
                    src="https://images.unsplash.com/photo-1740477959006-798042a324aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cmUlMjBkb2N1bWVudCUyMGVuY3J5cHRpb24lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NDUyMTU2MXww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Secure encryption technology"
                    className="h-[380px] w-full object-cover lg:h-[430px]"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative overflow-hidden bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 py-10 text-white lg:py-12">
          <div className="absolute inset-0 opacity-40">
            <motion.div
              className="absolute -left-16 top-8 h-48 w-48 rounded-full bg-cyan-300/40 blur-3xl"
              animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute right-0 top-0 h-64 w-64 rounded-full bg-fuchsia-300/30 blur-3xl"
              animate={{ x: [0, -25, 0], y: [0, 25, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
          <WaveAnimation />
          <div className="container relative z-10 mx-auto px-4 text-center lg:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-4 text-3xl font-bold lg:text-4xl">
                Start Signing Documents Digitally
              </h2>
              <p className="mx-auto mb-8 max-w-3xl text-lg text-blue-100">
                Join thousands of businesses using SealSure for secure electronic signatures
              </p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <a href={marketplaceUrl} target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    className="h-14 rounded-2xl bg-white px-8 text-base text-blue-600 shadow-xl transition-transform duration-300 hover:scale-[1.03] hover:bg-blue-50" 
                  >
                    Get API Access <ArrowRight className="ml-2" />
                  </Button>
                </a>
                <Link to="/contact?intent=sales&product=esign#contact-form">
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-14 rounded-2xl border-2 border-white/70 bg-transparent px-8 text-base text-white transition-transform duration-300 hover:scale-[1.03] hover:bg-white/10 hover:text-white"
                  >
                    Talk to Sales
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
}
