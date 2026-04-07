import { Helmet } from "react-helmet";
import { Link } from "react-router";
import { Code, Book, Terminal, Webhook, Key, Zap, CheckCircle2, ArrowRight, Shield, Rocket, Globe } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { motion } from "motion/react";

export function Developers() {
  const marketplaceUrl = "https://api-marketplace-uat.sealsure.in";
  const features = [
    {
      icon: Zap,
      title: "Quick Integration",
      description: "Get started in minutes with our RESTful APIs and comprehensive SDKs"
    },
    {
      icon: Shield,
      title: "Secure & Compliant",
      description: "Enterprise-grade security with ISO 27001 and SOC 2 Type II certification"
    },
    {
      icon: Code,
      title: "Developer Friendly",
      description: "Clean documentation, code samples, and sandbox environment"
    },
    {
      icon: Globe,
      title: "99.9% Uptime",
      description: "Auto-scaling infrastructure with sub-500ms response times"
    },
  ];

  const endpoints = [
    { method: "POST", path: "/api/v1/esign/initiate", desc: "Initiate eSign workflow" },
    { method: "GET", path: "/api/v1/esign/{id}/status", desc: "Check signature status" },
    { method: "POST", path: "/api/v1/estamp/calculate", desc: "Calculate stamp duty" },
    { method: "POST", path: "/api/v1/kyc/initiate", desc: "Start KYC verification" },
    { method: "POST", path: "/api/v1/noi/file", desc: "File NOI document" },
  ];

  return (
    <>
      <Helmet>
        <title>Developer Portal - API Documentation & Integration Guide | SealSure</title>
        <meta
          name="description"
          content="Access SealSure's complete API documentation, SDKs, code samples, and integration guides. Get started with our verification APIs in minutes."
        />
      </Helmet>

      <div className="min-h-screen">
        <section className="relative py-14 lg:py-14 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 text-white overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff33_1px,transparent_1px),linear-gradient(to_bottom,#ffffff33_1px,transparent_1px)] bg-[size:40px_40px]"></div>
          </div>
          
          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Badge className="mb-6 bg-white/20 text-white border-white/30 px-6 py-3 text-base">
                  <Code className="w-5 h-5 mr-2 inline" />
                  For Developers
                </Badge>
                <h1 className="text-5xl lg:text-7xl font-bold mb-6">
                  Build with Confidence
                </h1>
                <p className="text-xl lg:text-2xl text-blue-100 mb-12 leading-relaxed">
                  Access 100+ verification APIs with comprehensive documentation, SDKs, and dedicated support
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <a href={marketplaceUrl} target="_blank" rel="noopener noreferrer">
                    <Button
                      size="lg"
                      className="bg-white text-teal-600 hover:bg-teal-50 rounded-full text-lg px-12 py-7 shadow-2xl transform hover:scale-105 transition-all"
                    >
                      Sign Up for Free
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </a>
                  <a href={marketplaceUrl} target="_blank" rel="noopener noreferrer">
                    <Button
                      size="lg"
                      className="bg-white text-blue-600 hover:bg-blue-50 rounded-full text-lg px-12 py-7 shadow-2xl"
                    >
                      <Book className="mr-2 w-5 h-5" />
                      View Documentation
                    </Button>
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-14 lg:py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl lg:text-5xl font-bold mb-6">Quick Start Guide</h2>
              <p className="text-xl text-gray-600">Get up and running in under 5 minutes</p>
            </div>

            <div className="max-w-4xl mx-auto">
              <Tabs defaultValue="nodejs" className="w-full">
                <TabsList className="grid w-full grid-cols-4 mb-8">
                  <TabsTrigger value="nodejs">Node.js</TabsTrigger>
                  <TabsTrigger value="python">Python</TabsTrigger>
                  <TabsTrigger value="java">Java</TabsTrigger>
                  <TabsTrigger value="curl">cURL</TabsTrigger>
                </TabsList>
                
                <TabsContent value="nodejs">
                  <Card className="p-6 bg-gray-900 text-white">
                    <pre className="text-sm overflow-x-auto">
                      <code>{`// Install SDK
npm install sealsure-sdk

// Initialize client
const SealSure = require('sealsure-sdk');
const client = new SealSure('YOUR_API_KEY');

// Initiate eSign
const response = await client.esign.initiate({
  document: fs.readFileSync('document.pdf'),
  signers: [{
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+919876543210',
    method: 'aadhaar_otp'
  }]
});

console.log(response.signing_url);`}</code>
                    </pre>
                  </Card>
                </TabsContent>
                
                <TabsContent value="python">
                  <Card className="p-6 bg-gray-900 text-white">
                    <pre className="text-sm overflow-x-auto">
                      <code>{`# Install SDK
pip install sealsure

# Initialize client
from sealsure import SealSure
client = SealSure(api_key='YOUR_API_KEY')

# Initiate eSign
response = client.esign.initiate(
    document=open('document.pdf', 'rb'),
    signers=[{
        'name': 'John Doe',
        'email': 'john@example.com',
        'phone': '+919876543210',
        'method': 'aadhaar_otp'
    }]
)

print(response['signing_url'])`}</code>
                    </pre>
                  </Card>
                </TabsContent>
                
                <TabsContent value="java">
                  <Card className="p-6 bg-gray-900 text-white">
                    <pre className="text-sm overflow-x-auto">
                      <code>{`// Add Maven dependency
<dependency>
  <groupId>com.sealsure</groupId>
  <artifactId>sdk</artifactId>
  <version>1.0.0</version>
</dependency>

// Initialize client
SealSure client = new SealSure("YOUR_API_KEY");

// Initiate eSign
SignRequest request = new SignRequest()
    .addSigner("John Doe", "john@example.com")
    .setDocument("document.pdf");
    
SignResponse response = client.esign().initiate(request);
System.out.println(response.getSigningUrl());`}</code>
                    </pre>
                  </Card>
                </TabsContent>
                
                <TabsContent value="curl">
                  <Card className="p-6 bg-gray-900 text-white">
                    <pre className="text-sm overflow-x-auto">
                      <code>{`curl -X POST https://api.sealsure.in/v1/esign/initiate \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "document": "base64_encoded_pdf",
    "signers": [{
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+919876543210",
      "method": "aadhaar_otp"
    }]
  }'`}</code>
                    </pre>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>

        <section className="py-14 bg-gray-50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl lg:text-5xl font-bold mb-6">API Endpoints</h2>
              <p className="text-xl text-gray-600">Complete REST API reference</p>
            </div>

            <div className="max-w-4xl mx-auto space-y-4">
              {endpoints.map((endpoint, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-center gap-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        endpoint.method === 'POST' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {endpoint.method}
                      </span>
                      <code className="flex-1 font-mono text-gray-700">{endpoint.path}</code>
                      <p className="text-gray-600 hidden md:block">{endpoint.desc}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 lg:py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl lg:text-5xl font-bold mb-6">Developer Features</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: Terminal, title: "Sandbox Environment", desc: "Test all APIs without real charges" },
                { icon: Webhook, title: "Webhooks", desc: "Real-time event notifications" },
                { icon: Book, title: "Comprehensive Docs", desc: "Detailed guides and tutorials" },
                { icon: Zap, title: "99.9% Uptime", desc: "SLA-backed reliability" },
                { icon: Key, title: "Secure Authentication", desc: "OAuth 2.0 and API keys" },
                { icon: CheckCircle2, title: "24/7 Support", desc: "Technical support anytime" },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-8 h-full hover:shadow-xl transition-shadow">
                    <feature.icon className="w-12 h-12 text-blue-600 mb-4" />
                    <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                    <p className="text-gray-600">{feature.desc}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">Ready to Build?</h2>
            <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto">
              Get your API keys and start integrating in minutes
            </p>
            <a href={marketplaceUrl} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 rounded-full text-lg px-8">
                Get API Keys
              </Button>
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
