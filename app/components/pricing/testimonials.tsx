import Image from "next/image";
import { stats, testimonials, type Testimonial } from "./proof";

/* Proof from goabroad.com/advertise (see proof.ts), in three shapes:
   one big quote between the plans and the table (Notion), a row of partner
   quotes (Go Overseas' "What our partners say at each level"), and a strip
   of GoAbroad's numbers (the logo / "trusted by" row under Notion's and
   Linear's headings). */

function Author({ t, size = 48 }: { t: Testimonial; size?: number }) {
    return (
        <div className="flex items-center gap-3">
            <Image
                src={t.photo}
                alt=""
                width={size}
                height={size}
                className="shrink-0 rounded-full object-cover"
                style={{ width: size, height: size }}
            />
            <div className="text-sm">
                <p className="font-semibold text-neutral-800">{t.name}</p>
                <p className="text-slate-500">
                    {t.role}, {t.organization}
                </p>
            </div>
        </div>
    );
}

export function QuoteFeature() {
    const t = testimonials.greg;
    return (
        <figure className="mx-auto flex w-full max-w-4xl flex-col gap-8 text-center">
            <blockquote className="text-2xl leading-snug font-medium tracking-tight text-neutral-800 md:text-3xl md:leading-snug">
                <span aria-hidden="true" className="text-cobalt-500">
                    “
                </span>
                {t.quote}
                <span aria-hidden="true" className="text-cobalt-500">
                    ”
                </span>
            </blockquote>
            <figcaption className="flex justify-center">
                <Author t={t} size={56} />
            </figcaption>
        </figure>
    );
}

export function TestimonialRow() {
    const items = [testimonials.greg, testimonials.david, testimonials.bill];
    return (
        <ul className="grid gap-6 lg:grid-cols-3">
            {items.map((t) => (
                <li key={t.name}>
                    <figure className="flex h-full flex-col justify-between gap-6 rounded-xl border border-slate-200 bg-white p-6">
                        <blockquote className="leading-relaxed text-slate-700">“{t.quote}”</blockquote>
                        <figcaption>
                            <Author t={t} />
                        </figcaption>
                    </figure>
                </li>
            ))}
        </ul>
    );
}

export function StatStrip() {
    return (
        <dl className="mx-auto grid max-w-5xl grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
            {stats.map((s) => (
                <div key={s.label} className="flex flex-col items-center gap-1 text-center">
                    <dt className="order-2 text-sm text-slate-600">{s.label}</dt>
                    <dd className="order-1 text-2xl font-bold tracking-tight text-neutral-900 md:text-3xl">
                        {s.value}
                    </dd>
                </div>
            ))}
        </dl>
    );
}
