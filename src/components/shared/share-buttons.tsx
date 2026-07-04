"use client";

import { Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ShareButtonsProps {
  title: string;
  text?: string;
}

export function ShareButtons({ title, text }: ShareButtonsProps) {
  const url = typeof window !== "undefined" ? window.location.href : "";
  const shareText = text || `Check out ${title} on CareerBanao - Free online tools for India!`;

  const shareLinks = [
    {
      name: "WhatsApp",
      href: `https://wa.me/?text=${encodeURIComponent(`${shareText}\n${url}`)}`,
      color: "hover:bg-green-50 hover:text-green-700 hover:border-green-300",
    },
    {
      name: "Twitter",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}`,
      color: "hover:bg-sky-50 hover:text-sky-700 hover:border-sky-300",
    },
    {
      name: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      color: "hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300",
    },
  ];

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, text: shareText, url });
      } catch {}
    }
  };

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-xs text-muted-foreground flex items-center gap-1">
        <Share2 className="h-3 w-3" /> Share:
      </span>
      {shareLinks.map((link) => (
        <a
          key={link.name}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`px-2.5 py-1 text-xs rounded-md border border-border transition-colors ${link.color}`}
        >
          {link.name}
        </a>
      ))}
      {typeof navigator !== "undefined" && "share" in navigator && (
        <Button variant="ghost" size="sm" onClick={handleNativeShare} className="text-xs h-7 px-2">
          More
        </Button>
      )}
    </div>
  );
}
