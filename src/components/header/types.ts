interface HeaderLink {
  href: string;
  title: string;
}

interface HeaderProps {
  links: HeaderLink[];
  logo: string;
}

export type { HeaderLink, HeaderProps };
