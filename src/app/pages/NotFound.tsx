import { Link } from "react-router";
import { Home, Search, ArrowRight } from "lucide-react";
import { Button } from "../components/ui/button";
import { motion } from "motion/react";

export function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="mb-8">
            <div className="text-9xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              404
            </div>
          </div>
          
          <h1 className="text-3xl lg:text-5xl font-bold mb-6">
            Page Not Found
          </h1>
          
          <p className="text-xl text-gray-600 mb-10">
            Sorry, the page you're looking for doesn't exist or has been moved.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full text-lg px-8"
              >
                <Home className="mr-2 w-5 h-5" />
                Go Home
              </Button>
            </Link>
            <Link to="/resources">
              <Button
                size="lg"
                variant="outline"
                className="rounded-full text-lg px-8"
              >
                <Search className="mr-2 w-5 h-5" />
                Browse Resources
              </Button>
            </Link>
          </div>
          
          <div className="mt-16 pt-16 border-t border-gray-200">
            <h2 className="text-xl font-semibold mb-6">Popular Pages</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { name: "eSign", path: "/esign" },
                { name: "KYC/AML", path: "/kyc" },
                { name: "Developers", path: "/developers" },
                { name: "Contact", path: "/contact" },
              ].map((link, index) => (
                <Link key={index} to={link.path}>
                  <Button
                    variant="ghost"
                    className="w-full justify-between group"
                  >
                    {link.name}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
