export interface BaseNavItem {
  id: number;
  label: string;
  href?: string;
}

export interface NavLinkItem extends BaseNavItem {
  type?: "normal";
}

export interface NavDropDown extends BaseNavItem {
  type: "drop-down";
  children: NavLinkItem[];
}

export type NavItem = NavLinkItem | NavDropDown;
