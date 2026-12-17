import { BarChart3, Brain, Building2, CalendarCheck, Cloud, Code2, Cpu, Database, Globe2, Landmark, Megaphone, Palette, Settings, ShieldCheck, ShoppingCart, Smartphone, Users } from 'lucide-react';
import '../styles/card-icon.css';

const ICONS = {
  'ai-ml': Brain, 'web-dev': Code2, 'mobile-dev': Smartphone, 'cloud-devops': Cloud,
  cybersecurity: ShieldCheck, ecommerce: ShoppingCart, 'erp-crm': Database,
  'data-analytics': BarChart3, 'ui-ux': Palette, 'digital-marketing': Megaphone,
  code: Code2, demos: CalendarCheck, presence: Globe2, security: ShieldCheck,
  operations: Settings, marketing: Megaphone, people: Users,
  hyderabad: Building2, bengaluru: Cpu, washington: Landmark
};

export default function CardIcon({ name }) {
  const Icon = ICONS[name];
  return Icon ? <span className="card-icon" aria-hidden="true"><Icon size={24} /></span> : null;
}
