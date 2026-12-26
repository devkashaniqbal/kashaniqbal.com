import {
  Blocks,
  Bot,
  Box,
  Cloud,
  Compass,
  Globe,
  Handshake,
  Layers,
  LayoutDashboard,
  MessagesSquare,
  PenTool,
  PhoneCall,
  Plug,
  RefreshCw,
  Rocket,
  ShoppingBag,
  Smartphone,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  workflow: Workflow,
  bot: Bot,
  messages: MessagesSquare,
  phone: PhoneCall,
  compass: Compass,
  rocket: Rocket,
  layers: Layers,
  smartphone: Smartphone,
  globe: Globe,
  bag: ShoppingBag,
  dashboard: LayoutDashboard,
  refresh: RefreshCw,
  pen: PenTool,
  cloud: Cloud,
  plug: Plug,
  box: Box,
  blocks: Blocks,
  handshake: Handshake,
  users: Users,
};

export default function ServiceIcon({
  name,
  size = 22,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const Icon = ICONS[name] ?? Layers;
  return <Icon size={size} strokeWidth={1.6} className={className} aria-hidden />;
}
