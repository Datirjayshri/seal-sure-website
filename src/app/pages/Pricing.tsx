import { Link } from "react-router";
import { Helmet } from "react-helmet";
import { ArrowRight, Zap, Shield, Code2, Rocket } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { motion } from "motion/react";

export function Pricing() {
  const marketplaceUrl = "https://api-marketplace-uat.sealsure.in";
  const payAsYouGo = [
    { 
      service: "eSign", 
      // price: "₹5", 
      // unit: "per signature",
      description: "Aadhaar-based and DSC-enabled digital signatures"
    },
    { 
      service: "KYC Verification", 
      // price: "₹8", 
      // unit: "per check",
      description: "Complete identity verification with video KYC"
    },
    { 
      service: "e-Stamp", 
      // price: "Duty + ₹10", 
      // unit: "per certificate",
      description: "Digital stamp duty across 21 Indian states"
    },
    { 
      service: "NOI Filing", 
      // price: "₹50", 
      // unit: "per filing",
      description: "Automated Notice of Intimation filing"
    },
    { 
      service: "PAN Verification", 
      // price: "₹3", 
      // unit: "per check",
      description: "Instant PAN validation with IT records"
    },
    { 
      service: "Aadhaar Verification", 
      // price: "₹4", 
      // unit: "per check",
      description: "Secure verification via DigiLocker"
    },
    { 
      service: "GST Verification", 
      // price: "₹5", 
      // unit: "per check",
      description: "GSTIN validation and return filing status"
    },
    { 
      service: "Bank Account Verification", 
      // price: "₹6", 
      // unit: "per check",
      description: "Penny-drop and name match verification"
    },
    { 
      service: "Driving License Check", 
      // price: "₹7", 
      // unit: "per check",
      description: "RTO database validation"
    },
    { 
      service: "Employment Verification", 
      // price: "₹12", 
      // unit: "per check",
      description: "UAN and EPFO verification"
    },
  ];

  const features = [
    {
      icon: Zap,
      title: "Instant Activation",
      description: "Start using APIs immediately after sign up"
    },
    {
      icon: Shield,
      title: "No Lock-in",
      description: "Pay only for what you use, cancel anytime"
    },
    {
      icon: Code2,
      title: "Developer Ready",
      description: "Integrate quickly with clear APIs and implementation support"
    },
    {
      icon: Rocket,
      title: "Scale Effortlessly",
      description: "Auto-scaling infrastructure handles any volume"
    },
  ];

  return (
    <>
      <Helmet>
        <title>Pricing - Pay As You Go | SealSure</title>
        <meta
          name="description"
          content="Simple pay-as-you-go pricing for eSign, KYC verification, e-Stamp, and 50+ APIs. No monthly fees, no commitments. Pay only for what you use."
        />
      </Helmet>

      <div className="min-h-screen">
        <section className="relative pt-4 pb-8 lg:pt-6 lg:pb-10 bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white overflow-hidden">
          <div className="absolute inset-0 opacity-15">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(168,85,247,0.18),transparent_28%),radial-gradient(circle_at_80%_30%,rgba(59,130,246,0.15),transparent_30%),radial-gradient(circle_at_50%_80%,rgba(236,72,153,0.1),transparent_25%)]"></div>
          </div>
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff12_1px,transparent_1px),linear-gradient(to_bottom,#ffffff12_1px,transparent_1px)] bg-[size:72px_72px]"></div>
          </div>
          
          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-3xl lg:text-5xl font-bold mb-3">
                  Pay Only for What You Use
                </h1>
                <p className="text-base lg:text-lg text-slate-200 mb-0 leading-relaxed">
                  Transparent usage-based pricing built for fast teams and enterprise scale.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-10 lg:py-12 bg-white border-b">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-5 max-w-6xl mx-auto items-start">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-base lg:text-lg font-bold mb-1 whitespace-nowrap">{feature.title}</h3>
                  <p className="text-gray-600 text-sm max-w-[220px] mx-auto leading-6">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Pay As You Go Pricing */}
        <section className="py-10 lg:py-12 bg-gradient-to-br from-gray-50 to-blue-50/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl lg:text-3xl font-bold mb-3">Pay-As-You-Go Pricing</h2>
                <p className="text-base lg:text-lg text-gray-600 max-w-3xl mx-auto">
                  Transparent pricing with no hidden charges. Only pay for successful API calls.
                </p>
              </motion.div>
            </div>

            <div className="max-w-5xl mx-auto">
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-3">
                {payAsYouGo.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <Card className="p-4 h-full hover:shadow-xl transition-all border-2 hover:border-blue-300">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-bold text-base lg:text-lg mb-1">{item.service}</h3>
                          <p className="text-gray-600 text-sm">{item.description}</p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <div className="text-lg lg:text-xl font-bold text-blue-600 whitespace-nowrap">{item.price}</div>
                          <div className="text-gray-500 text-xs lg:text-sm">{item.unit}</div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative mt-6 overflow-hidden rounded-[2rem] text-center"
              >
                <div className="absolute inset-0 opacity-70">
                  <motion.div
                    className="absolute -left-12 top-4 h-32 w-32 rounded-full bg-blue-300/40 blur-3xl"
                    animate={{ x: [0, 28, 0], y: [0, 18, 0] }}
                    transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <motion.div
                    className="absolute right-0 top-0 h-36 w-36 rounded-full bg-fuchsia-300/35 blur-3xl"
                    animate={{ x: [0, -24, 0], y: [0, 20, 0] }}
                    transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
                  />
                </div>
                <Card className="relative z-10 p-5 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 border-2 border-blue-200 shadow-[0_24px_60px_-32px_rgba(79,70,229,0.45)]">
                  <h3 className="text-lg font-bold mb-2">Need Higher Volumes?</h3>
                  <p className="text-gray-700 mb-3 text-sm lg:text-base">
                    Get custom pricing and dedicated support for enterprise needs
                  </p>
                  <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <Link to="/contact?intent=sales#contact-form" className="w-full sm:w-auto">
                      <Button
                        size="lg"
                        className="h-14 w-full min-w-[200px] rounded-full border border-blue-100 bg-white px-7 text-base text-blue-600 shadow-sm transition-transform duration-300 hover:scale-[1.03] hover:bg-blue-50 sm:w-auto"
                      >
                        Contact Sales
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </Button>
                    </Link>
                    <a
                      href={marketplaceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto"
                    >
                      <Button
                        size="lg"
                        className="h-14 w-full min-w-[200px] rounded-full border border-blue-100 bg-white px-7 text-base text-blue-600 shadow-sm transition-transform duration-300 hover:scale-[1.03] hover:bg-blue-50 sm:w-auto"
                      >
                        Sign Up for Free
                      </Button>
                    </a>
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="pt-0 pb-8 lg:pt-1 lg:pb-10 bg-white">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-4"
              >
                <h2 className="text-xl lg:text-2xl font-bold mb-2">Frequently Asked Questions</h2>
              </motion.div>

              <div className="space-y-3">
                {[
                  {
                    q: "How does billing work?",
                    a: "You're billed monthly for the API calls you make. Only successful calls are charged. Failed requests are free."
                  },
                  {
                    q: "Is there a minimum commitment?",
                    a: "No minimum commitment. You can start with as little as ₹500 and scale up as needed."
                  },
                  // {
                  //   q: "Can I test before going live?",
                  //   a: "Yes. Our team can help you evaluate the APIs and plan your production rollout before launch."
                  // },
                  {
                    q: "What payment methods do you accept?",
                    a: "We accept all major credit/debit cards, net banking, UPI, and bank transfers for enterprise clients."
                  },
                  {
                    q: "Do you offer volume discounts?",
                    a: "Yes! Contact our sales team for custom pricing on high-volume usage."
                  },
                ].map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="p-3 lg:p-4">
                      <h3 className="font-bold text-sm lg:text-base mb-1">{faq.q}</h3>
                      <p className="text-gray-600 text-sm">{faq.a}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative overflow-hidden py-12 lg:py-14 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-white">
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
          <div className="container relative z-10 mx-auto px-4 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl lg:text-5xl font-bold mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-base lg:text-lg text-blue-100 mb-6 max-w-3xl mx-auto">
                Sign up now and get ₹500 free credits to test our platform
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href={marketplaceUrl} target="_blank" rel="noopener noreferrer">
                  <Button 
                    size="lg" 
                    className="bg-white text-blue-600 hover:bg-blue-50 rounded-full text-base px-8 py-5"
                  >
                    Start Free Trial
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </a>
                <Link to="/contact?intent=sales#contact-form">
                  <Button
                    size="lg"
                    className="bg-white text-blue-600 hover:bg-blue-50 rounded-full text-base px-8 py-5 shadow-2xl"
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
