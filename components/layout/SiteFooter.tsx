import Link from "next/link";
import { profileContent } from "@/lib/profile";

const pages = [
  { label: "Games", href: "/games" },
  { label: "PC1", href: "/pc1" },
  { label: "Work", href: "/work" },
  { label: "All projects by year", href: "/devlog" },
];

export default function SiteFooter() {
  const email = profileContent.contact.find((c) => c.label === "Email")!;
  return (
    <footer className="bg-tint">
      <div className="shell flex flex-wrap items-start justify-between gap-x-16 gap-y-10 pb-24 pt-14">
        <div>
          <p className="display text-[min(1.1rem,calc((100vw-2.5rem)/21.5))] sm:text-3xl">
            <a href={email.href} className="link">
              {email.value}
            </a>
          </p>
          <p className="mt-4 max-w-md text-base leading-7 text-cream-dim">{profileContent.availability}</p>
        </div>
        <nav aria-label="Footer" className="flex gap-x-14 text-base">
          <ul className="space-y-2">
            {pages.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="link">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="space-y-2">
            {profileContent.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="link">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="w-full text-sm text-cream-mute">© {new Date().getFullYear()} Marwan Summakieh, Copenhagen</p>
      </div>
    </footer>
  );
}
