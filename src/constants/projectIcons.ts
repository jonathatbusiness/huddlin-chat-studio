import { BriefcaseBusiness, ChartNoAxesCombined, ClipboardList, Cloud, CodeXml, Database, FolderKanban, GraduationCap, Landmark, Package, RefreshCw, Rocket, Server, Settings, ShieldCheck, ShoppingCart, Target, Truck, Users, Workflow } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ProjectIconId } from '../types/studio';

export const defaultProjectIconId: ProjectIconId = 'business';
export const projectIcons = [
  { id: 'business', label: 'Business', Icon: BriefcaseBusiness }, { id: 'operations', label: 'Operations', Icon: Settings },
  { id: 'development', label: 'Development', Icon: CodeXml }, { id: 'data', label: 'Data', Icon: Database },
  { id: 'infrastructure', label: 'Infrastructure', Icon: Server }, { id: 'cloud', label: 'Cloud', Icon: Cloud },
  { id: 'processes', label: 'Processes', Icon: Workflow }, { id: 'analytics', label: 'Analytics', Icon: ChartNoAxesCombined },
  { id: 'commerce', label: 'Commerce', Icon: ShoppingCart }, { id: 'logistics', label: 'Logistics', Icon: Truck },
  { id: 'training', label: 'Training', Icon: GraduationCap }, { id: 'hr', label: 'Human Resources', Icon: Users },
  { id: 'finance', label: 'Finance', Icon: Landmark }, { id: 'compliance', label: 'Compliance', Icon: ShieldCheck },
  { id: 'launch', label: 'Launch', Icon: Rocket }, { id: 'project-management', label: 'Project Management', Icon: FolderKanban },
  { id: 'transformation', label: 'Transformation', Icon: RefreshCw }, { id: 'strategy', label: 'Strategy', Icon: Target },
  { id: 'supply-chain', label: 'Supply Chain', Icon: Package }, { id: 'requirements', label: 'Requirements', Icon: ClipboardList },
] as const satisfies readonly { id: ProjectIconId; label: string; Icon: LucideIcon }[];

export function isProjectIconId(value: unknown): value is ProjectIconId {
  return projectIcons.some((item) => item.id === value);
}

export function getProjectIcon(id: unknown) {
  return projectIcons.find((item) => item.id === id) ?? projectIcons[0];
}
