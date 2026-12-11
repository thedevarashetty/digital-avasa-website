import {
  Compass, Target, Clapperboard, Layers, Workflow, Megaphone, Smartphone, Magnet, CalendarDays, Map,
  PenTool, Sparkles, UserRound, Shapes, MonitorSmartphone, Search, MessageCircle, Bot, Filter, Building2,
  Store, Rocket, GraduationCap, Stethoscope, Mic, UtensilsCrossed, Briefcase, Languages, BookOpen, Video,
  CalendarClock, ClipboardCheck, Hammer, MessagesSquare, Send, Infinity as InfinityIcon, Award, Laptop,
  TrendingUp, Building, RefreshCw, type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Compass, Target, Clapperboard, Layers, Workflow, Megaphone, Smartphone, Magnet, CalendarDays, Map,
  PenTool, Sparkles, UserRound, Shapes, MonitorSmartphone, Search, MessageCircle, Bot, Filter, Building2,
  Store, Rocket, GraduationCap, Stethoscope, Mic, UtensilsCrossed, Briefcase, Languages, BookOpen, Video,
  CalendarClock, ClipboardCheck, Hammer, MessagesSquare, Send, Infinity: InfinityIcon, Award, Laptop,
  TrendingUp, Building, RefreshCw,
};

export function Icon({ name, className, strokeWidth = 1.75 }: { name: string; className?: string; strokeWidth?: number }) {
  const C = icons[name] ?? Sparkles;
  return <C className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
