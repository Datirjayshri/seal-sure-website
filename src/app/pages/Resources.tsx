import { Link, useNavigate } from "react-router";
import {
  BookOpen,
  FileText,
  Video,
  Code,
  ArrowRight,
  Clock,
} from "lucide-react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { motion } from "motion/react";
import { OptimizedImage } from "../components/utils";
import { AdvancedParticles, WaveAnimation, GradientOrbs } from "../components/AdvancedAnimations";

export function Resources() {
  const navigate = useNavigate();
  const marketplaceUrl = "https://api-marketplace-uat.sealsure.in";
  const categories = [
    {
      icon: BookOpen,
      title: "Guides & Tutorials",
      count: "45+ articles",
      color: "from-blue-600 to-indigo-600",
    },
    {
      icon: Video,
      title: "Video Tutorials",
      count: "20+ videos",
      color: "from-purple-600 to-pink-600",
    },
    {
      icon: Code,
      title: "Code Examples",
      count: "100+ samples",
      color: "from-emerald-600 to-teal-600",
    },
    {
      icon: FileText,
      title: "Case Studies",
      count: "30+ stories",
      color: "from-orange-600 to-amber-600",
    },
  ];

  const articles = [
    {
      title: "Getting Started with SealSure eSign API",
      category: "Tutorial",
      readTime: "5 min read",
      date: "March 20, 2026",
      image: "https://images.unsplash.com/photo-1666018215790-867b14fe4822?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwc2lnbmF0dXJlJTIwZG9jdW1lbnQlMjBzaWduaW5nfGVufDF8fHx8MTc3NDUxOTk2OXww&ixlib=rb-4.1.0&q=80&w=1080",
      contactLink: "/contact?intent=demo&product=esign#contact-form",
    },
    {
      title: "Understanding KYC Compliance in India",
      category: "Guide",
      readTime: "8 min read",
      date: "March 18, 2026",
      image: "https://images.unsplash.com/photo-1762340275855-ae8f4c2c144e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpZGVudGl0eSUyMHZlcmlmaWNhdGlvbiUyMHNlY3VyaXR5fGVufDF8fHx8MTc3NDUxOTk2OXww&ixlib=rb-4.1.0&q=80&w=1080",
      contactLink: "/contact?intent=demo&product=kyc#contact-form",
    },
    {
      title: "How HDFC Reduced Onboarding Time by 80%",
      category: "Case Study",
      readTime: "6 min read",
      date: "March 15, 2026",
      image: "https://images.unsplash.com/photo-1649056172285-79288aefaaa8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW50ZWNoJTIwYmFua2luZyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzc0NDQ1NDQ2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      contactLink: "/contact?intent=sales&industry=banking#contact-form",
    },
    {
      title: "e-Stamp Integration: Complete Developer Guide",
      category: "Tutorial",
      readTime: "10 min read",
      date: "March 12, 2026",
      image: "https://images.unsplash.com/photo-1760952851538-17a59f691efe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcGklMjBkZXZlbG9wbWVudCUyMGNvZGluZ3xlbnwxfHx8fDE3NzQ1MTk5NzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      contactLink: "/contact?intent=demo&product=estamp#contact-form",
    },
    {
      title: "Building Secure Video KYC Workflows",
      category: "Guide",
      readTime: "7 min read",
      date: "March 10, 2026",
      image: "https://images.unsplash.com/photo-1762341114881-669da93fef88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGRpZ2l0YWwlMjB0ZWNobm9sb2d5JTIwb2ZmaWNlfGVufDF8fHx8MTc3NDUxOTk2OHww&ixlib=rb-4.1.0&q=80&w=1080",
      contactLink: "/contact?intent=demo&product=kyc#contact-form",
    },
    {
      title: "NOI Filing: Section 89B Compliance Guide",
      category: "Guide",
      readTime: "6 min read",
      date: "March 8, 2026",
      image: "https://images.unsplash.com/photo-1576267423048-15c0040fec78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMHN1Y2Nlc3N8ZW58MXx8fHwxNzc0NDE0MDAyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      contactLink: "/contact?intent=demo&product=noi#contact-form",
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative py-10 lg:py-12 bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white overflow-hidden">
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
              <h1 className="text-4xl lg:text-6xl font-bold mb-4">
                Resources & Learning Center
              </h1>
              <p className="text-lg lg:text-2xl text-slate-200">
                Guides, tutorials, and best practices to help you succeed
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="pt-8 pb-6 lg:pt-10 lg:pb-8">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border-2">
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center mb-4`}
                  >
                    <category.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{category.title}</h3>
                  <p className="text-gray-600">{category.count}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="pt-3 pb-6 lg:pt-4 lg:pb-8 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-5">
            <h2 className="text-2xl lg:text-4xl font-bold mb-3">
              Latest Articles & Guides
            </h2>
            <p className="text-sm lg:text-base text-gray-600">
              Stay updated with the latest in digital onboarding
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {articles.map((article, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer h-full flex flex-col">
                  <div className="relative h-24 overflow-hidden">
                    <OptimizedImage
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-white/90 backdrop-blur-sm text-blue-600 px-2.5 py-1 rounded-full text-xs font-semibold">
                        {article.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-3 flex-1 flex flex-col">
                    <h3 className="text-sm font-semibold mb-1.5 line-clamp-2 flex-1">
                      {article.title}
                    </h3>
                    <div className="flex items-center justify-between text-xs text-gray-600">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{article.readTime}</span>
                      </div>
                      <span>{article.date}</span>
                    </div>
                    <Button
                      variant="ghost"
                      className="mt-1.5 w-full justify-between group text-sm"
                      onClick={() => navigate(article.contactLink)}
                    >
                        Read More
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-14 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-white">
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
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              Need Help Getting Started?
            </h2>
            <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto">
              Our technical documentation and support team are here to help
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={marketplaceUrl} target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-blue-50 rounded-full text-lg px-8"
                >
                  View Documentation
                </Button>
              </a>
              <Link to="/contact?intent=support#contact-form">
                <Button
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-blue-50 rounded-full text-lg px-8"
                >
                  Contact Support
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
