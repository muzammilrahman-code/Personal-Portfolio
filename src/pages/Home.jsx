import { motion } from "framer-motion";
import { ArrowRight, Copy, Check, Mail, MessageCircle, Phone, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { CONTACT_INFO } from "@/config/contact";

const Home = () => {
  const [copied, setCopied] = useState(false);
  const email = CONTACT_INFO.email;
  const whatsappNumber = CONTACT_INFO.whatsapp.replace(/\D/g, "");

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const handleEmailClick = (e) => {
    if (window.innerWidth <= 640) {
      window.location.href = `mailto:${email}`;
      e.preventDefault();
    } else {
      copyToClipboard();
    }
  };

  return (
    <div className="min-h-screen px-4 pt-24 pb-16 flex items-center justify-center">
      <div className="relative z-10 w-full max-w-6xl mx-auto grid gap-10 lg:grid-cols-[1.2fr,0.8fr] items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-4 py-2 text-sm text-gray-300">
            <Sparkles className="h-4 w-4" />
            Available for freelance and collaboration
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-none">
              Muzammil Rahman
            </h1>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-semibold text-gray-300 tracking-tight">
              Full Stack Developer
            </h2>
          </div>

          <p className="max-w-2xl text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed">
            I build modern web applications, AI-powered tools, and polished user experiences with React, Node.js, Express, and MongoDB. My focus is clean architecture, fast interfaces, and products that feel intuitive from the first click.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform hover:-translate-y-0.5"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/20"
            >
              Contact Me
            </Link>
          </div>

          <button
            onClick={handleEmailClick}
            className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-left transition-colors hover:bg-white/12"
            aria-label={`Email: ${email}`}
          >
            <Mail className="h-5 w-5 text-gray-300" />
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-[0.3em] text-gray-500">Email</p>
              <div className="flex items-center gap-2">
                <span className="truncate text-sm sm:text-base text-gray-200">{email}</span>
                <span className="opacity-0 transition-opacity group-hover:opacity-100">
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4 text-gray-400" />
                  )}
                </span>
              </div>
            </div>
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid gap-4 rounded-3xl border border-white/10 bg-white/8 p-5"
        >
          {[
            { label: "Stack", value: "MERN + Tailwind" },
            { label: "Focus", value: "AI tools & SaaS applications" },
            { label: "Location", value: CONTACT_INFO.location },
            { label: "Contact", value: CONTACT_INFO.phone, icon: Phone },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between rounded-2xl bg-black/20 px-4 py-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-gray-500">{item.label}</p>
                <p className="mt-1 text-sm sm:text-base text-white">{item.value}</p>
              </div>
              {item.icon ? <item.icon className="h-5 w-5 text-gray-400" /> : <MessageCircle className="h-5 w-5 text-gray-400" />}
            </div>
          ))}

          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-medium text-black transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Me
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
