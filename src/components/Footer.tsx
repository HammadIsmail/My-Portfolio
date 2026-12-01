"use client";

import { Icon } from "@iconify/react";

const Footer = () => {
  const socialLinks = [
    { icon: "lucide:github", link: "https://github.com/HammadIsmail", label: "GitHub" },
    { icon: "lucide:linkedin", link: "https://www.linkedin.com/in/muhammad-hammad-uet/", label: "LinkedIn" },
    { icon: "lucide:instagram", link: "https://www.instagram.com/itx_hammad_ismail/", label: "Instagram" },
  ];

  return (
    <footer className="py-10 border-t border-foreground/[0.08] mt-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-[14px] text-foreground">
          <span className="font-semibold tracking-tight">Hammad</span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
          <span className="text-[13px] font-mono text-muted-foreground ml-2">
            © {new Date().getFullYear()} Muhammad Hammad
          </span>
        </div>

        <div className="flex items-center gap-2">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-[8px] surface-raised text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-[color,border-color] duration-150 flex items-center justify-center"
              aria-label={social.label}
            >
              <Icon icon={social.icon} className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
