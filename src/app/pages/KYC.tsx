import { Link } from "react-router";
import {
  ArrowRight,
  CheckCircle2,
  Fingerprint,
  Camera,
  FileSearch,
  Shield,
  AlertTriangle,
  Clock,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { motion } from "motion/react";
import { AdvancedParticles, WaveAnimation, GradientOrbs } from "../components/AdvancedAnimations";

export function KYC() {
  const marketplaceUrl = "https://api-marketplace-uat.sealsure.in";
  const features = [
    {
      icon: FileSearch,
      title: "Document Verification",
      description: "Aadhaar, PAN, Passport, DL, Voter ID with OCR",
    },
    {
      icon: Camera,
      title: "Face Match & Liveness",
      description: "AI-powered face matching with anti-spoofing",
    },
    {
      icon: AlertTriangle,
      title: "PEP & Sanctions Screening",
      description: "Real-time checks against global watchlists",
    },
    {
      icon: Shield,
      title: "Video KYC",
      description: "RBI-compliant V-CIP with live video verification",
    },
    {
      icon: Fingerprint,
      title: "Aadhaar eKYC",
      description: "UIDAI OTP-based instant verification",
    },
    {
      icon: Clock,
      title: "Sub-10 Second Response",
      description: "Lightning-fast verification with 99.9% accuracy",
    },
  ];

  const verifications = [
    { name: "Aadhaar XML/OCR", time: "< 5s" },
    { name: "PAN Card", time: "< 3s" },
    { name: "Driving License", time: "< 5s" },
    { name: "Passport", time: "< 5s" },
    { name: "Voter ID", time: "< 5s" },
    { name: "Bank Account", time: "< 7s" },
    { name: "GST Number", time: "< 8s" },
    { name: "UAN/EPFO", time: "< 10s" },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative py-14 lg:py-14 bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white overflow-hidden">
        <AdvancedParticles />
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
                AI-Powered Identity Verification
              </h1>
              
              <p className="text-xl lg:text-2xl text-blue-100 mb-10">
                Complete KYC/AML solution with OCR, face matching, liveness detection, and PEP screening
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href={marketplaceUrl} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 rounded-full text-lg px-8">
                    Sign Up for Free <ArrowRight className="ml-2" />
                  </Button>
                </a>
                <Link to="/contact?intent=demo&product=kyc#contact-form">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 rounded-full text-lg px-8">
                    Request Demo
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="pt-6 pb-8 lg:pt-8 lg:pb-10">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-8 text-center"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-3">Complete KYC Suite</h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
              RBI/PMLA compliant with AI-powered fraud detection
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 lg:p-7 h-full hover:shadow-xl transition-all duration-300 border-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg lg:text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-base text-gray-600">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="pt-4 pb-14 lg:pt-6 lg:pb-14 bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">Supported Verifications</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Instant verification across all major Indian identity documents
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {verifications.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 hover:shadow-lg transition-shadow border-2 hover:border-purple-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold mb-1">{item.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-blue-600">
                        <Clock className="w-4 h-4" />
                        <span>{item.time}</span>
                      </div>
                    </div>
                    <CheckCircle2 className="w-6 h-6 text-purple-600" />
                  </div>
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
        <div className="container relative z-10 mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              Start Verifying Identities Today
            </h2>
            <p className="mx-auto mb-10 max-w-3xl text-xl text-blue-100">
              AI-powered KYC/AML with 99.9% accuracy and sub-10 second response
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
