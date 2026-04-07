import { Link } from "react-router";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  CreditCard,
  QrCode,
  Shield,
  MapPin,
  IndianRupee,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { motion } from "motion/react";
import { GradientOrbs, WaveAnimation } from "../components/AdvancedAnimations";

export function EStamp() {
  const marketplaceUrl = "https://api-marketplace-uat.sealsure.in";
  const features = [
    {
      icon: MapPin,
      title: "Pan-India Coverage",
      description: "All states supported via SHCIL integration",
    },
    {
      icon: IndianRupee,
      title: "Instant Payment",
      description: "UPI, net banking, cards accepted",
    },
    {
      icon: QrCode,
      title: "QR Verification",
      description: "Secure QR code on every certificate",
    },
    {
      icon: FileText,
      title: "Auto-Attachment",
      description: "Certificate auto-affixed to documents",
    },
    {
      icon: Shield,
      title: "Blockchain Audit",
      description: "Immutable transaction records",
    },
    {
      icon: CreditCard,
      title: "Transparent Pricing",
      description: "Government duty + minimal platform fee",
    },
  ];

  const states = [
    "Maharashtra",
    "Karnataka",
    "Delhi",
    "Tamil Nadu",
    "Gujarat",
    "Rajasthan",
    "Uttar Pradesh",
    "West Bengal",
    "Telangana",
    "Kerala",
    "Punjab",
    "Haryana",
  ];

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 py-14 text-white lg:py-14">
        <GradientOrbs />
        <WaveAnimation />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                Digital Stamp Duty Made Easy
              </h1>
              
              <p className="mb-10 text-xl text-blue-100 lg:text-2xl">
                E-Stamp management system facilitating processing, tracking, and management of stamp papers across 21+ Indian states. Handles Traditional stamps, E-Stamps, and SHCIL stamps with complete lifecycle management.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href={marketplaceUrl} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="rounded-full bg-white px-8 text-lg text-blue-600 hover:bg-blue-50">
                    Sign Up for Free <ArrowRight className="ml-2" />
                  </Button>
                </a>
                <Link to="/contact?intent=demo&product=estamp#contact-form">
                  <Button size="lg" className="rounded-full bg-white px-8 text-lg text-blue-600 hover:bg-blue-50">
                    Request Demo
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="pt-6 pb-10 lg:pt-8 lg:pb-12">
        <div className="container mx-auto px-4 lg:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-8 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold lg:text-4xl">Complete e-Stamp Solution</h2>
            <p className="mx-auto max-w-3xl text-lg text-gray-600">
              Compliant with Indian Stamp Act, 1899 and SHCIL guidelines
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full border-2 p-6 transition-all duration-300 hover:shadow-xl">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold lg:text-xl">{feature.title}</h3>
                  <p className="text-sm text-gray-600 lg:text-base">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-gray-50 to-blue-50 pt-6 pb-10 lg:pt-8 lg:pb-12">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-8 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold lg:text-4xl">Pan-India Coverage</h2>
            <p className="mx-auto max-w-3xl text-lg text-gray-600">
              Integrated with all state stamp authorities
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {states.map((state, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <Card className="border-2 p-4 text-center transition-shadow hover:border-blue-200 hover:shadow-lg">
                  <CheckCircle2 className="mx-auto mb-2 h-6 w-6 text-blue-600" />
                  <p className="font-semibold">{state}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 py-14 text-white lg:py-14">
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
        <div className="container relative z-10 mx-auto px-4 text-center lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              Start Using e-Stamp Today
            </h2>
            <p className="mx-auto mb-10 max-w-3xl text-xl text-blue-100">
              Instant stamp certificates with government-approved verification
            </p>
            <a href={marketplaceUrl} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="rounded-full bg-white px-8 text-lg text-blue-600 hover:bg-blue-50">
                Get Started <ArrowRight className="ml-2" />
              </Button>
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
