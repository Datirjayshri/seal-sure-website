import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { AIChatbot } from "../components/AIChatbot";
import { Toaster } from "../components/ui/sonner";

export function Root() {
  const location = useLocation();

  useEffect(() => {
    // Let hash-targeted pages like the contact form manage their own scroll.
    if (location.hash) {
      return;
    }

    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname, location.search, location.hash]);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <AIChatbot />
      <Toaster />
    </div>
  );
}
