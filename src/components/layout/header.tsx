"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { LanguageToggle } from "@/components/layout/language-toggle";
import { cn } from "@/lib/utils";

export function Header() {
  const t = useTranslations("nav");
  const tCommon = useTranslations("common");
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toolsDropdownOpen, setToolsDropdownOpen] = useState(false);

  const primaryLinks = [
    { href: "/resume-builder", label: t("resumeBuilder") },
    { href: "/cover-letter", label: t("coverLetter") },
    { href: "/salary-calculator", label: t("salaryCalculator") },
  ];

  const moreTools = [
    { href: "/invoice-generator", label: t("invoiceGenerator") },
    { href: "/certificate-maker", label: t("certificateMaker") },
    { href: "/rent-agreement", label: t("rentAgreement") },
    { href: "/income-tax-calculator", label: t("incomeTax") },
  ];

  const allLinks = [...primaryLinks, ...moreTools];

  // Extract locale from pathname
  const locale = pathname.split("/")[1];

  const isActive = (href: string) => {
    return pathname === `/${locale}${href}` || pathname.startsWith(`/${locale}${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold text-primary">
            {tCommon("siteName")}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-5" aria-label="Main navigation">
          {primaryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                isActive(link.href)
                  ? "text-primary"
                  : "text-muted-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}

          {/* More Tools Dropdown */}
          <div className="relative">
            <button
              onClick={() => setToolsDropdownOpen(!toolsDropdownOpen)}
              onBlur={() => setTimeout(() => setToolsDropdownOpen(false), 150)}
              className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              aria-expanded={toolsDropdownOpen}
              aria-haspopup="true"
            >
              {t("tools")}
              <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", toolsDropdownOpen && "rotate-180")} />
            </button>
            {toolsDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-56 rounded-md border border-border bg-background shadow-lg py-1 z-50">
                {moreTools.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "block px-4 py-2 text-sm transition-colors hover:bg-accent",
                      isActive(link.href)
                        ? "text-primary bg-primary/5"
                        : "text-muted-foreground"
                    )}
                    onClick={() => setToolsDropdownOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Right side: Language toggle + Mobile menu */}
        <div className="flex items-center gap-3">
          <LanguageToggle />

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="lg:hidden border-t border-border bg-background" aria-label="Mobile navigation">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
            {allLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "text-sm font-medium py-2.5 px-3 rounded-md transition-colors",
                  isActive(link.href)
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
