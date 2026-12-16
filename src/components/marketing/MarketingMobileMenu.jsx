"use client";

import useMobileMenuClose from "@/components/shared/useMobileMenuClose";
import { NavLink } from "./NavLink";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { AuthActions } from "./MarketingAuth";

export default function MarketingMobileMenu({ open, onOpenChange, navigation, pathname, activeSection }) {
  const closeHandlers = useMobileMenuClose(open, onOpenChange, 1024);
  return (
      <Sheet open={open} onOpenChange={onOpenChange}>
        {open && <SheetContent {...closeHandlers} side="right" className="marketing w-[min(22rem,90vw)] p-6 lg:hidden">
          <SheetHeader>
            <SheetTitle>Menu</SheetTitle>
          </SheetHeader>
          <div className="flex flex-col gap-2 type-body-sm text-foreground">
            {navigation.map((item) => (
              <NavLink
                key={item.label}
                href={item.href}
                pathname={pathname}
                activeSection={activeSection}
                mobile
                onClick={() => onOpenChange(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <AuthActions mobile />
          </div>
        </SheetContent>}
      </Sheet>
  );
}
