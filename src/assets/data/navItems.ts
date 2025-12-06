import type { NavItem } from "../../types/index";

export const navItems: NavItem[] = [
  {
    id: 1,
    label: "Home",
    href: "/",
  },
  {
    id: 2,
    label: "Services",
    href: "/services",
  },
  {
    id: 3,
    label: "Courses",
    href: "/courses",
  },
  {
    id: 4,
    label: "Pages",
    type: "drop-down",
    children: [
      {
        id: 41,
        label: "About Us",
        href: "/about",
      },
      {
        id: 42,
        label: "Our Services",
        href: "/services",
      },
      {
        id: 43,
        label: "Contact Us",
        href: "/contact",
      },
    ],
  },
  {
    id: 5,
    label: "Testimonials",
    href: "/testimonials",
  },
  {
    id: 6,
    label: "Contact Us",
    href: "/contact",
  },
];
