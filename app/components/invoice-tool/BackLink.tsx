"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { findByToken } from "./data";

/* The link above the card. Invoices opened from inside GoAbroad (the lead
   threshold upgrade flow) lead back there, to the upgrade version named in
   ?from= when there is one; everything else goes back to the prototype
   index. */
export default function BackLink() {
    const token = usePathname().match(/^\/invoice-tool\/([^/]+)/)?.[1];
    const from = useSearchParams().get("from");
    const returnTo = token ? findByToken(token)?.returnTo : undefined;
    const back = returnTo
        ? {
              label: returnTo.label,
              href:
                  from && /^[a-z]+$/.test(from)
                      ? `${returnTo.href}?upgrade=${from}`
                      : returnTo.href,
          }
        : { label: "All prototypes", href: "/" };

    return (
        <Link href={back.href} className="font-semibold text-cobalt-500 hover:text-cobalt-700">
            ‹ {back.label}
        </Link>
    );
}
