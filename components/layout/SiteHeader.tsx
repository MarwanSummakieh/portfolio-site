"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Games", href: "/games" },
  { label: "PC1", href: "/pc1" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-30 bg-page">
      <div className="shell flex h-16 items-center justify-between gap-3">
        <Link href="/" aria-label="Marwan Summakieh, home" className="shrink-0">
          <Image src="/brand/marwan-mark.webp" alt="" width={1214} height={402} priority sizes="130px" className="h-8 w-auto sm:h-11" />
        </Link>
        <nav aria-label="Main" className="-mr-2 flex items-center sm:mr-0 sm:gap-2">
          {navItems.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-1.5 py-2 text-[0.85rem] min-[380px]:px-2 min-[380px]:text-[0.9rem] font-semibold transition-colors sm:px-4 sm:text-base ${
                  active ? "bg-butter text-page" : "hover:bg-tint"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
