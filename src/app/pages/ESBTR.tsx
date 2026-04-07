import { Link } from "react-router";
import {
  ArrowRight,
  CheckCircle2,
  Landmark,
  MapPin,
  FileText,
  Shield,
  Building2,
  BadgeCheck,
  ReceiptIndianRupee,
  Sparkles,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { motion } from "motion/react";
import { AdvancedParticles, GradientOrbs, WaveAnimation } from "../components/AdvancedAnimations";

export function ESBTR() {
  const marketplaceUrl = "https://api-marketplace-uat.sealsure.in";

  const features = [
    // {
    //   icon: Landmark,
    //   title: "Maharashtra State Workflow",
    //   description: "Purpose-built treasury and registration processes.",
    // },
    {
      icon: FileText,
      title: "Digital Receipt Generation",
      description: "Generate ESBTR receipts with clear audit-ready transaction records.",
    },
    {
      icon: ReceiptIndianRupee,
      title: "Stamp Duty Ready",
      description: "Support streamlined stamp duty handling for applicable Maharashtra use cases.",
    },
    {
      icon: Shield,
      title: "Secure Record Keeping",
      description: "Keep transaction history organized with traceable receipt references.",
    },
    {
      icon: BadgeCheck,
      title: "Compliance-Focused",
      description: "Designed for teams handling regulated documentation in Maharashtra.",
    },
    {
      icon: Building2,
      title: "Enterprise Friendly",
      description: "Useful for institutions, legal teams, lenders, and document-heavy workflows.",
    },
  ];

  const useCases = [
    "Loan and mortgage documentation",
    "Property-linked agreements",
    "Institutional legal paperwork",
    "Treasury receipt tracking",
    "Stamp duty support workflows",
    "Document audit preparation",
  ];

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 py-14 text-white lg:py-14">
        <AdvancedParticles />
        <GradientOrbs />
        <WaveAnimation />
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.1fr)_320px]"
            >
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="mb-5 inline-flex items-center gap-3 rounded-full border border-white/20 bg-gradient-to-r from-blue-500/20 to-purple-500/20 px-6 py-3 backdrop-blur-xl"
                >
                  <Sparkles className="h-5 w-5 animate-pulse text-yellow-400" />
                  <span className="font-semibold text-white">Maharashtra State Only</span>
                  <span className="rounded-full border border-green-500/30 bg-green-500/20 px-3 py-1 text-sm text-green-300">
                    ESBTR
                  </span>
                </motion.div>

                <h1 className="mb-5 text-4xl font-bold lg:text-6xl">
                  Electronic Secure Bank and Treasury Receipt  
                </h1>

                <p className="mb-8 max-w-3xl text-xl text-blue-100 lg:text-2xl">
                  This page is dedicated to Maharashtra-specific ESBTR workflows and positioning. For broader multi-state stamp duty needs, please use the standard e-Stamp offering.
                </p>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <a href={marketplaceUrl} target="_blank" rel="noopener noreferrer">
                    <Button size="lg" className="group h-13 rounded-2xl bg-white px-8 text-lg text-blue-600 shadow-2xl transition-all hover:scale-105 hover:bg-blue-50">
                      Sign Up for Free <ArrowRight className="ml-2" />
                    </Button>
                  </a>
                  <Link to="/contact?intent=demo&product=esbtr#contact-form">
                    <Button size="lg" className="h-13 rounded-2xl bg-white px-8 text-lg text-blue-600 shadow-2xl transition-all hover:scale-105 hover:bg-blue-50">
                      Request Demo
                    </Button>
                  </Link>
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="mt-6 flex flex-wrap gap-5"
                >
                  {[
                    // { icon: MapPin, text: "Maharashtra Only" },
                    { icon: Shield, text: "Regulated Workflows" },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <item.icon className="h-5 w-5 text-emerald-400" />
                      <span className="font-medium text-blue-100">{item.text}</span>
                    </div>
                  ))}
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <Card className="border-white/10 bg-white/10 p-6 text-white backdrop-blur-xl">
                  <div className="rounded-2xl border border-white/10 bg-slate-950/30 p-5">
                    <div className="mb-3 flex items-center gap-2 text-cyan-200">
                      <Landmark className="h-5 w-5" />
                      
                    </div>
                    <p className="text-sm leading-relaxed text-blue-100">
                      This page is dedicated to Maharashtra-specific ESBTR workflows and positioning. For broader multi-state stamp duty needs, please use the standard e-Stamp offering.
                    </p>
                  </div>
                </Card>
              </motion.div>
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
            <h2 className="mb-4 text-3xl font-bold lg:text-4xl">Built ESBTR Operations</h2>
            <p className="mx-auto max-w-3xl text-lg text-gray-600">
              A focused experience specific receipt workflows, document support, and compliance-oriented teams.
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
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 via-red-500 to-pink-500">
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

      <section className="bg-gradient-to-br from-gray-50 to-orange-50 pt-6 pb-10 lg:pt-8 lg:pb-12">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-8 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold lg:text-4xl">Common ESBTR Use Cases</h2>
            <p className="mx-auto max-w-3xl text-lg text-gray-600">
              Practical Maharashtra workflows where ESBTR support can help teams move faster.
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {useCases.map((useCase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <Card className="border-2 p-5 transition-shadow hover:border-orange-200 hover:shadow-lg">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-orange-600" />
                    <p className="font-medium text-slate-800">{useCase}</p>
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
        <div className="container relative z-10 mx-auto px-4 text-center lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-6 text-3xl font-bold lg:text-5xl">
              Need ESBTR Support?
            </h2>
            <p className="mx-auto mb-10 max-w-3xl text-xl text-blue-100">
              Talk to our team specific ESBTR workflow support and implementation guidance.
            </p>
            <Link to="/contact?intent=demo&product=esbtr&state=maharashtra#contact-form">
              <Button size="lg" className="rounded-full bg-white px-8 text-lg text-blue-600 hover:bg-blue-50">
                Contact Team <ArrowRight className="ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
