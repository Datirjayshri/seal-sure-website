import { useEffect, useState } from "react";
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
  ScanSearch,
  BadgeCheck,
  FileCheck,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { motion } from "motion/react";
import { AdvancedParticles, WaveAnimation, GradientOrbs } from "../components/AdvancedAnimations";

export function KYC() {
  const marketplaceUrl = "https://api-marketplace-uat.sealsure.in";
  const [openPan, setOpenPan] = useState(false);
  const [activePanStep, setActivePanStep] = useState(0);

  const panVerificationSteps = [
    {
      title: "PAN submitted",
      description: "PAN number is captured and normalized for validation.",
      icon: Fingerprint,
    },
    {
      title: "Database match",
      description: "Identity details are checked against source records.",
      icon: ScanSearch,
    },
    {
      title: "Verification complete",
      description: "Status is confirmed and the response is prepared instantly.",
      icon: BadgeCheck,
    },
  ];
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
    { name: "PAN Card", time: "< 3s" },
    { name: "Driving License", time: "< 5s" },
    { name: "Passport", time: "< 5s" },
    { name: "Voter ID", time: "< 5s" },
    { name: "Bank", time: "< 7s" },
    { name: "GST", time: "< 8s" },
    { name: "UAN/EPFO", time: "< 10s" },
    { name: "Aadhaar XML/OCR", time: "< 5s" },
    { name: "Mobile", time: "< 2s" },
    { name: "Court", time: "< 12s" },
    { name: "UDYAM", time: "< 6s" },
     {name: "CIBIL",time:"<6s"}
  ];

  useEffect(() => {
    if (!openPan) {
      setActivePanStep(0);
      return;
    }

    const intervalId = window.setInterval(() => {
      setActivePanStep((currentStep) =>
        currentStep === panVerificationSteps.length - 1 ? currentStep : currentStep + 1
      );
    }, 900);

    return () => window.clearInterval(intervalId);
  }, [openPan, panVerificationSteps.length]);

  return (
    <div className="min-h-screen">
      <section className="relative py-14 lg:py-14 bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white overflow-hidden">
        <AdvancedParticles />
        <GradientOrbs />
        <WaveAnimation />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}n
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
                <Card
                  className={`p-6 hover:shadow-lg transition-shadow border-2 hover:border-purple-200 ${
                    item.name === "PAN Card" ? "cursor-pointer" : ""
                  }`}
                  onClick={item.name === "PAN Card" ? () => setOpenPan(true) : undefined}
                >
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

      <Dialog open={openPan} onOpenChange={setOpenPan}>
        <DialogContent className="max-w-xl border-blue-100 bg-white p-0 overflow-hidden">
          <div className="bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-6 text-white">
            <DialogHeader className="text-left">
              <DialogTitle className="text-2xl font-bold text-white">
                PAN Verification Steps
              </DialogTitle>
              <DialogDescription className="text-base text-blue-100">
                See how PAN verification moves from input to confirmed response in seconds.
              </DialogDescription>
            </DialogHeader>
          </div>

          <div className="space-y-5 p-6">
            <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-5">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-600">
                    Live Flow
                  </p>
                  <h3 className="text-xl font-semibold text-slate-900">
                    PAN Card Verification
                  </h3>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600">
                  <FileCheck className="h-6 w-6 text-white" />
                </div>
              </div>

              <div className="space-y-3">
                {panVerificationSteps.map((step, stepIndex) => {
                  const isCompleted = stepIndex < activePanStep;
                  const isActive = stepIndex === activePanStep;

                  return (
                    <motion.div
                      key={step.title}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, delay: stepIndex * 0.08 }}
                      className={`rounded-2xl border p-4 transition-all ${
                        isCompleted || isActive
                          ? "border-blue-200 bg-white shadow-sm"
                          : "border-slate-200 bg-slate-50"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl ${
                            isCompleted
                              ? "bg-green-100 text-green-600"
                              : isActive
                                ? "bg-blue-100 text-blue-600"
                                : "bg-slate-200 text-slate-500"
                          }`}
                        >
                          <step.icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-3">
                            <h4 className="font-semibold text-slate-900">{step.title}</h4>
                            {isCompleted ? (
                              <CheckCircle2 className="h-5 w-5 text-green-600" />
                            ) : isActive ? (
                              <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                                Processing
                              </span>
                            ) : (
                              <span className="text-xs font-medium text-slate-400">
                                Pending
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-sm leading-relaxed text-slate-600">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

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
