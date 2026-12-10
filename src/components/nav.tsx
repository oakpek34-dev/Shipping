"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconCarrier, IconOrders, IconSettings, IconStore, IconTruck } from "./icons";

const ITEMS = [
  { href: "/orders", label: "Orders", icon: IconOrders },
  { href: "/shipments", label: "Shipments", icon: IconTruck },
  { href: "/stores", label: "Channels", icon: IconStore },
  { href: "/carriers", label: "Carriers", icon: IconCarrier },
  { href: "/settings", label: "Settings", icon: IconSettings },
];

export function Nav() {
  const pathname = usePathname();
  return (
    <nav className="flex gap-1 lg:flex-col" aria-label="Main">
      {ITEMS.map(({ href, label, icon: Icon }) => {
        const active = pathname === href || pathname.startsWith(href + "/");
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={
              "flex items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors " +
              (active ? "bg-white/12 text-white" : "text-slate-400 hover:bg-white/6 hover:text-white")
            }
          >
            <Icon className="shrink-0" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
