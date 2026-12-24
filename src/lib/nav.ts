export interface NavItem {
  id: "home" | "work" | "about" | "awards" | "contact";
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "work", label: "Work", href: "/work" },
  { id: "about", label: "About", href: "/#about" },
  { id: "awards", label: "Awards", href: "/#awards" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

/** Section di halaman Home yang dipantau scroll-spy (urut dari atas ke bawah). */
export const spySections = ["about", "awards", "contact"] as const;
