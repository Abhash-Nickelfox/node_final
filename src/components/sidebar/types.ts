interface SidebarItem {
  id: string;
  label: string;
  href: string;
}

interface SidebarProps {
  items: SidebarItem[];
  activeId: string;
}

export { SidebarItem, SidebarProps };
