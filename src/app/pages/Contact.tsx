import { useEffect, useRef, useState } from "react";
import { useLocation, useSearchParams } from "react-router";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Building2,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { motion } from "motion/react";
import { AdvancedParticles, WaveAnimation, GradientOrbs } from "../components/AdvancedAnimations";
import { SALES_EMAIL, openMailClient } from "../lib/mail";

export function Contact() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const formRef = useRef<HTMLDivElement | null>(null);
  const countryOptions = [
    "India",
    "United States",
    "United Kingdom",
    "United Arab Emirates",
    "Singapore",
    "Canada",
    "Australia",
  ];

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    workEmail: "",
    phoneNumber: "",
    companyName: "",
    jobTitle: "",
    country: "",
    interest: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const intent = searchParams.get("intent");
    const product = searchParams.get("product");
    const industry = searchParams.get("industry");

    const productInterestMap: Record<string, string> = {
      esign: "esign",
      estamp: "estamp",
      kyc: "kyc",
      noi: "noi",
      api: "enterprise",
      enterprise: "enterprise",
    };

    if (!intent && !product && !industry) {
      return;
    }

    setFormData((currentFormData) => {
      const nextInterest =
        currentFormData.interest || (product ? productInterestMap[product] ?? "enterprise" : "");

      const messageParts = [
        intent === "demo" ? "I would like to book a demo." : "",
        product ? `Product of interest: ${product}.` : "",
        industry ? `Industry: ${industry}.` : "",
      ].filter(Boolean);

      const nextMessage =
        currentFormData.message || (messageParts.length > 0 ? messageParts.join(" ") : "");

      if (
        nextInterest === currentFormData.interest &&
        nextMessage === currentFormData.message
      ) {
        return currentFormData;
      }

      return {
        ...currentFormData,
        interest: nextInterest,
        message: nextMessage,
      };
    });
  }, [searchParams]);

  useEffect(() => {
    const shouldFocusForm =
      location.hash === "#contact-form" ||
      searchParams.has("intent") ||
      searchParams.has("product") ||
      searchParams.has("industry");

    if (!shouldFocusForm) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      if (!formRef.current) {
        return;
      }

      const headerOffset = 110;
      const formTop =
        formRef.current.getBoundingClientRect().top + window.scrollY - headerOffset;

      window.scrollTo({
        top: Math.max(formTop, 0),
        behavior: "smooth",
      });
    }, 100);

    return () => window.clearTimeout(timeoutId);
  }, [location.pathname, location.hash, searchParams.toString()]);

  const normalizeCountry = (value: string) => {
    const trimmed = value.trim();
    const normalized = trimmed.toLowerCase();

    if (normalized === "indian" || normalized === "india" || normalized === "bharat") {
      return "India";
    }

    if (
      normalized === "america" ||
      normalized === "usa" ||
      normalized === "us" ||
      normalized === "united states of america" ||
      normalized === "united states"
    ) {
      return "United States";
    }

    if (normalized === "uk" || normalized === "britain" || normalized === "england") {
      return "United Kingdom";
    }

    if (normalized === "uae") {
      return "United Arab Emirates";
    }

    return trimmed;
  };

  const validateForm = (sanitizedFormData: typeof formData) => {
    const errors: Record<string, string> = {};

    if (!sanitizedFormData.firstName) {
      errors.firstName = "First name is required.";
    }

    if (!sanitizedFormData.lastName) {
      errors.lastName = "Last name is required.";
    }

    if (!sanitizedFormData.workEmail) {
      errors.workEmail = "Work email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sanitizedFormData.workEmail)) {
      errors.workEmail = "Enter a valid work email.";
    }

    if (!sanitizedFormData.phoneNumber) {
      errors.phoneNumber = "Phone number is required.";
    }

    if (!sanitizedFormData.companyName) {
      errors.companyName = "Company name is required.";
    }

    if (!sanitizedFormData.jobTitle) {
      errors.jobTitle = "Job title is required.";
    }

    if (!sanitizedFormData.country) {
      errors.country = "Country is required.";
    }

    if (!sanitizedFormData.message) {
      errors.message = "Message is required.";
    }

    return errors;
  };

  const buildMailtoLink = (sanitizedFormData: typeof formData) => {
    const subject = encodeURIComponent(
      `Contact Request - ${sanitizedFormData.firstName} ${sanitizedFormData.lastName}`.trim()
    );
    const body = encodeURIComponent(
      [
        `First Name: ${sanitizedFormData.firstName}`,
        `Last Name: ${sanitizedFormData.lastName}`,
        `Work Email: ${sanitizedFormData.workEmail}`,
        `Phone Number: ${sanitizedFormData.phoneNumber}`,
        `Company Name: ${sanitizedFormData.companyName}`,
        `Job Title: ${sanitizedFormData.jobTitle}`,
        `Country: ${sanitizedFormData.country}`,
        `Interested In: ${sanitizedFormData.interest || "General Inquiry"}`,
        "",
        "Message:",
        sanitizedFormData.message,
      ].join("\n")
    );

    return `mailto:${SALES_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");

    const sanitizedFormData = {
      ...formData,
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      workEmail: formData.workEmail.trim(),
      phoneNumber: formData.phoneNumber.trim(),
      companyName: formData.companyName.trim(),
      jobTitle: formData.jobTitle.trim(),
      country: normalizeCountry(formData.country),
      interest: formData.interest.trim(),
      message: formData.message.trim(),
    };
    const validationErrors = validateForm(sanitizedFormData);

    setFieldErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      openMailClient(buildMailtoLink(sanitizedFormData));
      setSubmitted(true);
      setFormData({
        firstName: "",
        lastName: "",
        workEmail: "",
        phoneNumber: "",
        companyName: "",
        jobTitle: "",
        country: "",
        interest: "",
        message: "",
      });
      setFieldErrors({});
      setTimeout(() => setSubmitted(false), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData({ ...formData, [name]: value });
    setFieldErrors((currentErrors) => {
      if (!currentErrors[name]) {
        return currentErrors;
      }

      const nextErrors = { ...currentErrors };
      delete nextErrors[name];
      return nextErrors;
    });
    setSubmitError("");
  };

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
                Let's Talk
              </h1>
              <p className="text-xl lg:text-2xl text-slate-200">
                Our team is here to help you transform your digital onboarding
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-8 lg:py-10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-5">
            <div ref={formRef} id="contact-form" className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="text-xl lg:text-2xl font-bold mb-5">
                  Send Us a Message
                </h2>

                {submitted ? (
                  <Card className="p-12 text-center border-2 border-green-200 bg-green-50">
                    <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-green-900 mb-2">
                      Thank You!
                    </h3>
                    <p className="text-green-700">
                      We've received your inquiry and will get back to you within 24 hours.
                    </p>
                  </Card>
                ) : (
                  <Card className="p-5">
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="firstName">First Name *</Label>
                          <Input
                            id="firstName"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            required
                            className={`mt-2 ${fieldErrors.firstName ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                            placeholder="John"
                          />
                          {fieldErrors.firstName ? (
                            <p className="mt-1 text-sm text-red-600">{fieldErrors.firstName}</p>
                          ) : null}
                        </div>
                        <div>
                          <Label htmlFor="lastName">Last Name *</Label>
                          <Input
                            id="lastName"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            required
                            className={`mt-2 ${fieldErrors.lastName ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                            placeholder="Doe"
                          />
                          {fieldErrors.lastName ? (
                            <p className="mt-1 text-sm text-red-600">{fieldErrors.lastName}</p>
                          ) : null}
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="workEmail">Work Email *</Label>
                          <Input
                            id="workEmail"
                            name="workEmail"
                            type="email"
                            value={formData.workEmail}
                            onChange={handleChange}
                            required
                            className={`mt-2 ${fieldErrors.workEmail ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                            placeholder="john@company.com"
                          />
                          {fieldErrors.workEmail ? (
                            <p className="mt-1 text-sm text-red-600">{fieldErrors.workEmail}</p>
                          ) : null}
                        </div>
                        <div>
                          <Label htmlFor="phoneNumber">Phone Number *</Label>
                          <Input
                            id="phoneNumber"
                            name="phoneNumber"
                            type="tel"
                            value={formData.phoneNumber}
                            onChange={handleChange}
                            required
                            className={`mt-2 ${fieldErrors.phoneNumber ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                            placeholder="+91 98765 43210"
                          />
                          {fieldErrors.phoneNumber ? (
                            <p className="mt-1 text-sm text-red-600">{fieldErrors.phoneNumber}</p>
                          ) : null}
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="companyName">Company Name *</Label>
                          <Input
                            id="companyName"
                            name="companyName"
                            value={formData.companyName}
                            onChange={handleChange}
                            required
                            className={`mt-2 ${fieldErrors.companyName ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                            placeholder="Your Company"
                          />
                          {fieldErrors.companyName ? (
                            <p className="mt-1 text-sm text-red-600">{fieldErrors.companyName}</p>
                          ) : null}
                        </div>
                        <div>
                          <Label htmlFor="jobTitle">Job Title *</Label>
                          <Input
                            id="jobTitle"
                            name="jobTitle"
                            value={formData.jobTitle}
                            onChange={handleChange}
                            required
                            className={`mt-2 ${fieldErrors.jobTitle ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                            placeholder="Product Manager"
                          />
                          {fieldErrors.jobTitle ? (
                            <p className="mt-1 text-sm text-red-600">{fieldErrors.jobTitle}</p>
                          ) : null}
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="country">Country *</Label>
                          <Select
                            value={formData.country}
                            onValueChange={(value) => {
                              setFormData({ ...formData, country: value });
                              setFieldErrors((currentErrors) => {
                                if (!currentErrors.country) {
                                  return currentErrors;
                                }

                                const nextErrors = { ...currentErrors };
                                delete nextErrors.country;
                                return nextErrors;
                              });
                              setSubmitError("");
                            }}
                          >
                            <SelectTrigger className={`mt-2 ${fieldErrors.country ? "border-red-500 focus:ring-red-500" : ""}`}>
                              <SelectValue placeholder="Select country" />
                            </SelectTrigger>
                            <SelectContent>
                              {countryOptions.map((country) => (
                                <SelectItem key={country} value={country}>
                                  {country}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          {fieldErrors.country ? (
                            <p className="mt-1 text-sm text-red-600">{fieldErrors.country}</p>
                          ) : null}
                        </div>
                        <div>
                          <Label htmlFor="interest">I'm interested in</Label>
                          <Select
                            value={formData.interest}
                            onValueChange={(value) =>
                              setFormData({ ...formData, interest: value })
                            }
                          >
                            <SelectTrigger className="mt-2">
                              <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="esign">eSign Platform</SelectItem>
                              <SelectItem value="estamp">e-Stamp Service</SelectItem>
                              <SelectItem value="kyc">KYC/AML Verification</SelectItem>
                              <SelectItem value="noi">NOI Filing</SelectItem>
                              <SelectItem value="all">All Services</SelectItem>
                              <SelectItem value="enterprise">Enterprise Solution</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          className={`mt-2 min-h-[100px] ${fieldErrors.message ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                          placeholder="Tell us about your requirements..."
                        />
                        {fieldErrors.message ? (
                          <p className="mt-1 text-sm text-red-600">{fieldErrors.message}</p>
                        ) : null}
                      </div>

                      {submitError ? (
                        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                          <p>{submitError}</p>
                        </div>
                      ) : null}

                      <Button
                        type="submit"
                        size="lg"
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full text-base"
                      >
                        {isSubmitting ? "Sending..." : "Send Message"}
                        <Send className="ml-2 w-5 h-5" />
                      </Button>
                    </form>
                  </Card>
                )}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-5"
            >
              <div>
                <h3 className="text-lg lg:text-xl font-bold mb-4">Contact Information</h3>
                <div className="space-y-3">
                  <Card className="p-4 hover:shadow-lg transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Email</h4>
                        <a
                          href={`mailto:${SALES_EMAIL}`}
                          onClick={(event) => {
                            event.preventDefault();
                            openMailClient(`mailto:${SALES_EMAIL}`);
                          }}
                          className="text-blue-600 hover:underline"
                        >
                          {SALES_EMAIL}
                        </a>
                        <p className="text-sm text-gray-600 mt-1">
                          We'll respond within 24 hours
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Phone</h4>
                          <a
                            href="tel:+919823888052"
                            className="text-blue-600 hover:underline"
                          >
                          +91 9823888052

                        </a>
                        <p className="text-sm text-gray-600 mt-1">
                          Mon-Fri, 9:00 AM - 6:00 PM IST
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Office</h4>
                        <p className="text-gray-700">
                          Contisoft Technologies
                          <br />
                          Pune, India
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <Building2 className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Sales Inquiries</h4>
                        <a
                          href={`mailto:${SALES_EMAIL}`}
                          onClick={(event) => {
                            event.preventDefault();
                            openMailClient(`mailto:${SALES_EMAIL}`);
                          }}
                          className="text-blue-600 hover:underline"
                        >
                          {SALES_EMAIL}
                        </a>
                        <p className="text-sm text-gray-600 mt-1">
                          For enterprise deals & partnerships
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
