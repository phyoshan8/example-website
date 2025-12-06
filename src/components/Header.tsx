import React, { useState } from "react";
import templatemoEduwell from "../assets/images/templatemo-eduwell.png";
import headerbg from "../assets/images/header-bg.png";
import type { NavItem } from "@/types";
import { ModeToggle } from "./mode-toggle";

import { Link } from "react-router";
import { ChevronDownIcon } from "lucide-react";
import { Button } from "./ui/button";
import { MenuIcon, XIcon } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface NavMenu {
  navItems: NavItem[];
}

function Header({ navItems }: NavMenu) {
  const [openDropdown, setOpenDropdown] = useState(false);

  return (
    <header className="sticky h-29 w-full overflow-visible bg-linear-to-b from-[#f6bf9f] to-[#db8bdd] xl:h-25 xl:from-transparent xl:to-transparent">
      <div className="relative flex h-full w-full items-center overflow-visible xl:top-2 xl:container xl:mx-auto">
        <img
          src={headerbg}
          alt="Background"
          className="absolute inset-0 z-33 hidden h-22 w-full saturate-150 xl:block"
        />

        <div className="relative z-50 container mx-auto flex h-full items-center justify-between p-4 xl:bottom-1.5 xl:pr-30 xl:pl-20">
          <Link to="/" className="flex items-center gap-2">
            <img src={templatemoEduwell} alt="EduWell Logo" className="h-14" />
          </Link>

          <div className="flex items-center gap-4">
            {/* Desktop Navigation */}
            <nav>
              <div className="text-md container mx-auto hidden items-center gap-8 font-medium text-white md:flex xl:text-lg">
                {navItems.map((item) => {
                  if (item.type === "drop-down") {
                    return (
                      <div className="group relative">
                        <Button
                          variant="link"
                          className="flex flex-row gap-2 text-lg font-medium text-white"
                        >
                          {item.label}
                          <ChevronDownIcon />
                        </Button>

                        <ul className="text-muted-foreground invisible absolute left-0 z-99 mt-1 ml-2 w-48 translate-y-7 rounded-lg bg-white opacity-0 shadow-lg transition-all delay-200 duration-100 ease-in-out group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                          {item.children.map((content) => (
                            <li key={content.id}>
                              <Link
                                to={String(content.href)}
                                className="group/item block size-full rounded-lg px-4 py-2 transition-all duration-200 ease-in-out hover:bg-gray-100 hover:text-purple-500"
                              >
                                <span className="block translate-x-14 transition-all duration-300 ease-in-out group-hover:translate-x-0 group-hover/item:translate-x-3">
                                  {content.label}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  } else {
                    return (
                      <Link key={item.href} to={String(item.href)}>
                        {item.label}
                      </Link>
                    );
                  }
                })}
              </div>
            </nav>
            {/* MobileView Navigation  */}
            <Button
              variant="outline"
              className="block p-2 md:hidden"
              onClick={() => setOpenDropdown(!openDropdown)}
              aria-expanded={openDropdown}
              aria-controls="mobile-menu"
            >
              {openDropdown ? (
                <XIcon className="size-full" />
              ) : (
                <MenuIcon className="size-full" />
              )}
            </Button>

            <div className="hidden lg:block">
              <ModeToggle />
            </div>
          </div>
        </div>
      </div>
      {/* Mobile dropDown menu */}

      {openDropdown && (
        <nav>
          <div className="z-999 mx-auto mt-8 flex w-80 flex-col items-center space-y-3 bg-gray-50 pt-2 text-lg shadow-lg md:hidden dark:text-black">
            {navItems.map((item) => {
              const menuItemClasses =
                "h-12 w-full border-b text-center hover:text-purple-500 flex items-center pb-4 justify-center";

              if (item.type === "drop-down") {
                return (
                  <div key={item.label} className="w-full">
                    <Accordion type="multiple">
                      <AccordionItem value={item.label}>
                        <AccordionTrigger
                          className={`${menuItemClasses} pt-3 text-lg font-normal`}
                        >
                          {item.label}
                        </AccordionTrigger>
                        <AccordionContent className="flex w-full flex-col items-center justify-center">
                          <ul className="flex w-full flex-col items-center justify-center text-sm">
                            {item.children.map((content) => (
                              <Link
                                to={String(content.href)}
                                key={content.id}
                                className="w-full"
                              >
                                <span className={menuItemClasses}>
                                  {content.label}
                                </span>
                              </Link>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </div>
                );
              } else {
                return (
                  <Link
                    key={item.href}
                    to={String(item.href)}
                    className={menuItemClasses}
                  >
                    {item.label}
                  </Link>
                );
              }
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;
