"use client";

import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";
import { usePortfolio, type SectionId } from "@/context/PortfolioContext";
import { useBlogsQuery } from "@/hooks/usePortfolioQueries";
import { cn } from "@/lib/utils";

const baseNavLinks: { id: SectionId; label: string }[] = [
  { id: "profile", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "hackathons", label: "Hackathons" },
  { id: "blogs", label: "Blogs" },
  { id: "services", label: "Expertise" },
  { id: "contact", label: "Contact" },
];

const Sidebar = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const { activeSection, navigateToSection } = usePortfolio();
  const { data: blogsData } = useBlogsQuery();

  const hasBlogs = (blogsData || []).length > 0;
  const navLinks = baseNavLinks.filter((link) => link.id !== "blogs" || hasBlogs);

  const handleNavClick = (id: SectionId) => {
    setOpen(false);
    if (!isHomePage) {
      window.location.href = `/#${id}`;
      return;
    }
    navigateToSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-background/85 backdrop-blur-md border-b border-foreground/[0.08]">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
        <Link
          href="/"
          onClick={() => isHomePage && navigateToSection("profile")}
          className="flex items-center gap-2 text-[17px] font-semibold tracking-tight text-foreground"
        >
          <span>Hammad</span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          {navLinks.map((link) => {
            const isActive = isHomePage && activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={cn(
                  "h-8 px-3 rounded-[8px] text-[14px] font-medium transition-[color,background-color] duration-150",
                  isActive
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                )}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => handleNavClick("contact")}
            className="h-9 px-4 rounded-[8px] bg-primary text-primary-foreground text-[14px] font-medium hover:opacity-90 active:scale-[0.98] transition-[opacity,transform] duration-150"
          >
            Get in touch
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className="w-9 h-9 flex items-center justify-center rounded-[8px] surface-raised text-foreground"
            >
              <Menu className="w-4 h-4" strokeWidth={1.5} />
            </SheetTrigger>
            <SheetContent side="top" className="w-full bg-card border-b border-foreground/[0.08] p-6 pt-12">
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const isActive = isHomePage && activeSection === link.id;
                  return (
                    <button
                      key={link.id}
                      onClick={() => handleNavClick(link.id)}
                      className={cn(
                        "w-full text-left h-10 px-3 rounded-[8px] text-[14px] font-medium transition-[color,background-color] duration-150",
                        isActive
                          ? "bg-secondary text-foreground"
                          : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                      )}
                    >
                      {link.label}
                    </button>
                  );
                })}
                <button
                  onClick={() => handleNavClick("contact")}
                  className="w-full mt-3 h-10 rounded-[8px] bg-primary text-primary-foreground text-center font-medium text-[14px]"
                >
                  Get in touch
                </button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Sidebar;
