"use client";
import { whatsappLink } from "@/config/site";
import { trackWhatsApp } from "@/lib/track";
import { WhatsAppGlyph } from "./Social";
import type { ReactNode } from "react";

export function WhatsAppLink({ message, source, className = "", children, icon = true }: { message: string; source: string; className?: string; children: ReactNode; icon?: boolean }) {
  const href = whatsappLink(message);
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsApp(source)} className={className}>
      {icon && <WhatsAppGlyph className="h-[18px] w-[18px]" />}
      {children}
    </a>
  );
}
