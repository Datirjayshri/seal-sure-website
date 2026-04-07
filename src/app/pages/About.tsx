import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import {
  Building2,
  Users,
  Target,
  Award,
  Globe,
  TrendingUp,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { motion, useInView } from "motion/react";
import { OptimizedImage } from "../components/utils";
import { AdvancedParticles, WaveAnimation, GradientOrbs } from "../components/AdvancedAnimations";

function AnimatedStat({
  value,
  label,
  suffix = "",
}: {
  value: number;
  label: string;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (!isInView) return;

    let frame = 0;
    const duration = 1200;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * easedProgress));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, value]);

  const displayValue = `${count}${suffix}`;

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl lg:text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-1">
        {displayValue}
      </div>
      <div className="text-gray-600 text-sm lg:text-base">{label}</div>
    </div>
  );
}

export function About() {
  const values = [
    {
      icon: Target,
      title: "Mission-Driven",
      description: "Digitizing India's onboarding infrastructure for a paperless future",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Committed to delivering world-class technology and service",
    },
    {
      icon: Globe,
      title: "Innovation",
      description: "Leveraging AI and blockchain for cutting-edge solutions",
    },
    {
      icon: TrendingUp,
      title: "Growth",
      description: "Empowering businesses to scale with confidence",
    },
  ];

  const stats = [
    { value: 2020, label: "Founded" },
    { value: 50, label: "Transactions Processed", suffix: "M+" },
    { value: 10, label: "Enterprise Clients", suffix: "k+" },
    { value: 150, label: "Team Members", suffix: "+" },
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
                Building India's Digital Future
              </h1>
              
              <p className="text-xl lg:text-2xl text-slate-200 mb-8">
                SealSure by Contisoft Technologies is revolutionizing digital onboarding with secure, compliant, and AI-powered solutions
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-8 lg:py-10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-6 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Our Story</h2>
              <div className="space-y-3 text-base lg:text-lg text-gray-700">
                <p>
                  Founded in 2020, SealSure emerged from Contisoft Technologies' vision to digitize India's complex regulatory and compliance landscape. We recognized that businesses struggled with fragmented digital onboarding solutions.
                </p>
                <p>
                  Today, we're India's leading platform for eSign, e-Stamp, KYC/AML, and NOI services, trusted by over 10,000 enterprises and processing 50+ million transactions.
                </p>
                <p>
                  Our team of 150+ engineers, compliance experts, and customer success professionals work tirelessly to deliver world-class technology that's secure, scalable, and simple to integrate.
                </p>
              </div>
              <Link to="/contact">
                <Button size="lg" className="mt-6 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full">
                  Join Our Team
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <OptimizedImage
                src="https://images.unsplash.com/photo-1576267423048-15c0040fec78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMHN1Y2Nlc3N8ZW58MXx8fHwxNzc0NDE0MDAyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="SealSure Team"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="pt-8 pb-3 lg:pt-10 lg:pb-4 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl lg:text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-base lg:text-lg text-gray-600">What drives us every day</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 h-full text-center hover:shadow-xl transition-shadow">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm lg:text-base text-gray-600">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="pt-3 pb-8 lg:pt-4 lg:pb-10 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl lg:text-4xl font-bold mb-4">By the Numbers</h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <AnimatedStat value={stat.value} label={stat.label} suffix={stat.suffix} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 py-14 text-white lg:py-16">
        <GradientOrbs />
        <WaveAnimation />
        <div className="container relative z-10 mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Want to Join Our Mission?
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-4xl mx-auto">
            We're always looking for talented individuals to join our team
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link to="/contact">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 rounded-full text-lg px-8">
                View Open Positions
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                size="lg"
                variant="outline"
                className="!border-2 !border-white/60 !bg-transparent !text-white hover:!bg-slate-900/20 hover:!text-white backdrop-blur-sm rounded-full text-lg px-8"
              >
                Contact Us
              </Button>
            </Link>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-blue-100 text-sm lg:text-lg">
            <div className="flex items-center gap-3">
              <Award className="w-5 h-5 text-cyan-300" />
              <span>Mission-Driven Team</span>
            </div>
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-cyan-300" />
              <span>150+ Team Members</span>
            </div>
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-cyan-300" />
              <span>Fast-Growing Platform</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
