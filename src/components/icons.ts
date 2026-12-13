import {
  Baby,
  Activity,
  Cpu,
  Gem,
  Crown,
  HeartPulse,
  MapPin,
  Scan,
  Shield,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  Sun,
  Syringe,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { IconName } from '@/data/clinic';

export const serviceIcons: Record<IconName, LucideIcon> = {
  stethoscope: Stethoscope,
  sparkles: Sparkles,
  shield: Shield,
  activity: Activity,
  smile: Smile,
  scan: Scan,
  syringe: Syringe,
  crown: Crown,
  sun: Sun,
  wrench: Wrench,
  baby: Baby,
  cpu: Cpu,
  zap: Zap,
  gum: HeartPulse,
  gem: Gem,
};

export const miscIcons: Record<string, LucideIcon> = {
  heart: HeartPulse,
  shieldCheck: ShieldCheck,
  mapPin: MapPin,
  cpu: Cpu,
};
