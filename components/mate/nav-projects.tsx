import { ExternalLink } from 'lucide-react';
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import personal from '@/lib/config/personal';

export function NavProjects() {
  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarGroupLabel>Projects</SidebarGroupLabel>
      <SidebarMenu>
        {personal.projects.map(({ name }) => (
          <SidebarMenuItem key={name}>
            <SidebarMenuButton asChild>
              <a
                href={`https://github.com/${personal.social.github}/${name.toLowerCase()}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {name}
                <ExternalLink className="ml-auto" />
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
