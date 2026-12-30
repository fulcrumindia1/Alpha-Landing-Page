import { motion } from "framer-motion";
import { ArrowRight, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { usePageMeta } from "@/hooks/usePageMeta";
import { APP_URL } from "@/content/productFacts";

export default function NotFound() {
  usePageMeta({
    title: "Page Not Found",
    description: "The page you are looking for doesn't exist or has been moved.",
    path: "/404",
  });

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <div className="absolute inset-0 bg-gradient-mesh opacity-30 pointer-events-none" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 text-center max-w-md w-full bg-card border border-border rounded-3xl p-6 sm:p-8 shadow-xl"
      >
        <Link href="/" className="inline-flex items-center gap-2 text-lg font-black mb-6">
          <img src="/brand-symbol.svg" alt="Fulcrum-India Logo" className="w-6 h-6 rounded-md shadow-xs" width="24" height="24" />
          <span>Fulcrum<span className="text-primary">-India</span></span>
        </Link>

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.1 }}
          className="w-20 h-20 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-5"
        >
          <span className="text-4xl font-black text-primary">404</span>
        </motion.div>

        <h1 className="text-2xl sm:text-3xl font-black mb-2">Page not found</h1>
        <p className="text-muted-foreground mb-6 text-xs sm:text-sm leading-relaxed">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
          <Link href="/" className="w-full sm:w-auto">
            <Button variant="outline" className="w-full sm:w-auto font-semibold border-primary/30">
              <Home className="w-4 h-4 mr-2" /> Back to Home
            </Button>
          </Link>
          <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
            <Button className="w-full sm:w-auto font-bold bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20">
              Get Started <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </a>
        </div>
      </motion.div>
    </div>
  );
}
