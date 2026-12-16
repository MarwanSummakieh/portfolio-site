import Image from "next/image";
import { profileContent } from "@/lib/profile";

export const metadata = {
  title: "Contact | Marwan Summakieh",
  description: "Get in touch with Marwan Summakieh, a game developer in Copenhagen.",
};

export default function ContactPage() {
  const { contact, socials, availability, languages } = profileContent;
  const email = contact.find((c) => c.label === "Email")!;
  const rest = [...contact.filter((c) => c !== email), ...socials];

  return (
    <div className="shell grid gap-x-14 gap-y-12 pb-24 pt-10 sm:pt-14 lg:grid-cols-[8fr,4fr]">
      <div className="min-w-0">
        <h1 className="display text-5xl sm:text-6xl">Contact</h1>
        <p className="mt-5 max-w-[56ch] text-lg leading-8 text-cream-dim">{availability} Email is the fastest way to reach me.</p>
        <p className="display mt-10 text-[min(1.1rem,calc((100vw-2.5rem)/21.5))] sm:text-3xl xl:text-4xl">
          <a href={email.href} className="link">
            {email.value}
          </a>
        </p>
        <dl className="mt-12">
          {rest.map((item) => (
            <div key={item.label} className="grid gap-x-8 gap-y-1 border-t border-line py-4 sm:grid-cols-[10rem,1fr]">
              <dt className="text-base text-cream-mute">{item.label}</dt>
              <dd className="text-lg font-semibold">
                <a
                  href={item.href}
                  className="link break-words"
                  {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {item.value}
                </a>
              </dd>
            </div>
          ))}
          <div className="grid gap-x-8 gap-y-1 border-t border-line py-4 sm:grid-cols-[10rem,1fr]">
            <dt className="text-base text-cream-mute">Languages</dt>
            <dd className="text-lg font-semibold">{languages.join(", ")}</dd>
          </div>
        </dl>
      </div>
      <Image
        src="/brand/marwan-mark.webp"
        alt="MARWAN, a wildstyle graffiti piece"
        width={1214}
        height={402}
        sizes="(min-width: 1024px) 33vw, 80vw"
        className="order-first w-full max-w-[16rem] lg:order-none lg:mt-4 lg:max-w-none"
      />
    </div>
  );
}
