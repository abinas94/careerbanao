"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { localeNames, type Locale } from "@/i18n/config";

export function LanguageToggle() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = () => {
    // Toggle between en and hi
    const newLocale: Locale = locale === "en" ? "hi" : "en";

    // Replace the locale segment in the pathname
    const segments = pathname.split("/");
    segments[1] = newLocale;
    const newPath = segments.join("/");

    router.push(newPath);
  };

  // Show the OTHER language as the button label (what you'd switch TO)
  const targetLocale: Locale = locale === "en" ? "hi" : "en";

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={switchLocale}
      className="gap-2 text-xs font-medium"
      aria-label={`Switch language to ${localeNames[targetLocale]}`}
    >
      <Globe className="h-3.5 w-3.5" />
      <span>{localeNames[targetLocale]}</span>
    </Button>
  );
}
