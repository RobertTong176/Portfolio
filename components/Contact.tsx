"use client";

import { motion } from "framer-motion";
import { FiMail, FiGithub, FiLinkedin } from "react-icons/fi";
import { SiFiverr } from "react-icons/si";
import MotionSection from "./MotionSection";
import MotionCard from "./MotionCard";

const contactLinks = [
  {
    name: "Email",
    href: "mailto:huy@example.com",
    icon: FiMail,
    label: "huy@example.com",
  },
  {
    name: "Github",
    href: "https://github.com/huy",
    icon: FiGithub,
    label: "github.com/huy",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/huy",
    icon: FiLinkedin,
    label: "linkedin.com/in/huy",
  },
  {
    name: "Fiverr",
    href: "https://fiverr.com/huy",
    icon: SiFiverr,
    label: "fiverr.com/huy",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 bg-dark/50">
      <div className="max-w-4xl mx-auto">
        <MotionSection className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Get In Touch
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            I&apos;m always open to new opportunities and interesting projects.
            Feel free to reach out!
          </p>
        </MotionSection>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact links */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {contactLinks.map((link, index) => (
              <MotionCard
                key={link.name}
                index={index}
              >
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-darker rounded-xl border border-gray-800 hover:border-primary/50 transition-colors group"
                >
                  <link.icon
                    size={24}
                    className="text-primary group-hover:text-white transition-colors"
                  />
                  <div>
                    <p className="text-white font-medium text-sm">{link.name}</p>
                    <p className="text-gray-400 text-sm">{link.label}</p>
                  </div>
                </a>
              </MotionCard>
            ))}
          </motion.div>

          {/* Contact form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="space-y-4"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="text"
              placeholder="Name"
              className="w-full p-4 bg-darker rounded-xl border border-gray-800 focus:border-primary focus:outline-none text-white placeholder-gray-500 text-sm"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full p-4 bg-darker rounded-xl border border-gray-800 focus:border-primary focus:outline-none text-white placeholder-gray-500 text-sm"
            />
            <textarea
              placeholder="Message"
              rows={4}
              className="w-full p-4 bg-darker rounded-xl border border-gray-800 focus:border-primary focus:outline-none text-white placeholder-gray-500 text-sm resize-none"
            />
            <button
              type="submit"
              className="w-full py-3 bg-primary hover:bg-primary-dark text-white font-medium rounded-xl transition-colors"
            >
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
