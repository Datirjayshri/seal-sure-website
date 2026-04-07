import { Link } from "react-router";
import {
  ArrowRight,
  Bell,
  Home,
  FileCheck,
  Building2,
  Clock,
  Shield,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { motion } from "motion/react";
import { GradientOrbs, WaveAnimation } from "../components/AdvancedAnimations";

export function NOI() {
  const marketplaceUrl = "https://api-marketplace-uat.sealsure.in";
  const features = [
    {
      icon: Bell,
      title: "Automated Filing",
      description: "Direct integration with state IGR portals",
    },
    {
      icon: FileCheck,
      title: "Document Generation",
      description: "Auto-generate compliant NOI documents",
    },
    {
      icon: Clock,
      title: "30-Day Compliance",
      description: "Never miss the statutory deadline",
    },
    {
      icon: Shield,
      title: "Digital Signing",
      description: "Integrated with SealSure eSign platform",
    },
    {
      icon: Building2,
      title: "Property Database",
      description: "Integrated property registry data",
    },
    {
      icon: Home,
      title: "Loan Management",
      description: "Track all mortgages in one dashboard",
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative py-14 lg:py-14 bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white overflow-hidden">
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
                Notice of Intimation for Mortgages
              </h1>
              
              <p className="text-xl lg:text-2xl text-blue-100 mb-10">
                Automated NOI filing under Section 89B of Registration Act, 1908. Stay compliant with zero hassle.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href={marketplaceUrl} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 rounded-full text-lg px-8">
                    Sign Up for Free <ArrowRight className="ml-2" />
                  </Button>
                </a>
                <Link to="/contact?intent=demo&product=noi#contact-form">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 rounded-full text-lg px-8">
                    Request Demo
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Complete NOI Solution</h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
              Fully compliant with Section 89B and state IGR requirements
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
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg lg:text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-base text-gray-600">{feature.description}</p>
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
              Automate Your NOI Filing
            </h2>
            <p className="mx-auto mb-10 max-w-3xl text-xl text-blue-100">
              Never miss the 30-day deadline. Fully automated and compliant.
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
