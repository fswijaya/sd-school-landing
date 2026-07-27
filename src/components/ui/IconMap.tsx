import {
  Award,
  BookMarked,
  BookOpen,
  Cpu,
  GraduationCap,
  Heart,
  Languages,
  MessageCircle,
  Monitor,
  Palette,
  Shield,
  Sparkles,
  Star,
  Trophy,
  UserCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

export const iconMap = {
  award: Award,
  users: Users,
  graduation: GraduationCap,
  trophy: Trophy,
  bookOpen: BookOpen,
  userCheck: UserCheck,
  shield: Shield,
  monitor: Monitor,
  heart: Heart,
  messageCircle: MessageCircle,
  sparkles: Sparkles,
  languages: Languages,
  cpu: Cpu,
  bookMarked: BookMarked,
  palette: Palette,
  star: Star,
} as const;

export type IconName = keyof typeof iconMap;

export function getIcon(name: IconName): LucideIcon {
  return iconMap[name];
}
