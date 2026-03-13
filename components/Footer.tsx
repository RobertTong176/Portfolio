import { FiGithub, FiLinkedin } from "react-icons/fi";
import { SiFiverr } from "react-icons/si";

const socialLinks = [
  { href: "https://github.com/huy", icon: FiGithub, label: "Github" },
  { href: "https://linkedin.com/in/huy", icon: FiLinkedin, label: "LinkedIn" },
  { href: "https://fiverr.com/huy", icon: SiFiverr, label: "Fiverr" },
];

export default function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-gray-800">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-gray-500 text-sm">
          &copy; 2026 Huy. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="text-gray-500 hover:text-white transition-colors"
            >
              <link.icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
