import { Layers, Server, Code2, Database, BookOpen, Cpu, Globe, Terminal } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
  Layers,
  Server,
  Code2,
  Database,
  BookOpen,
  Cpu,
  Globe,
  Terminal,
};

export default function DynamicIcon({ name, size = 20, color }: { name: string; size?: number; color?: string }) {
  const Icon = iconMap[name] ?? BookOpen;
  return <Icon size={size} color={color} />;
}