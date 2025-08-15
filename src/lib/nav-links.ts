import {
  Award,
  BookUser,
  LayoutDashboard,
  Leaf,
  LineChart,
  MessageCircle,
  Languages,
} from 'lucide-react';

export const navLinks = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/diagnose', label: 'Disease Diagnosis', icon: Leaf },
  {
    href: '/dashboard/market-prices',
    label: 'Market Prices',
    icon: LineChart,
  },
  { href: '/dashboard/advisory', label: 'Crop Advisory', icon: BookUser },
  { href: '/dashboard/schemes', label: 'Govt. Schemes', icon: Award },
  { href: '/dashboard/chatbot', label: 'AI Assistant', icon: MessageCircle },
];
