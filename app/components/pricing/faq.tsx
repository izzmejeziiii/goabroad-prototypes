import { FiPlus } from "react-icons/fi";
import { faqs } from "./copy";
import { Kicker } from "./shared";

/* An FAQ near the bottom of the page, as Go Overseas' provider plans page
   has. Laid out like /mygoabroad's FAQ block (heading column on the left,
   divided list on the right); each answer folds open with native
   <details>, so it works without JavaScript. */
export default function PricingFaq() {
    return (
        <section
            id="faq"
            aria-labelledby="faq-title"
            className="flex w-full scroll-mt-20 flex-col gap-8 rounded-2xl bg-slate-50 p-6 md:flex-row md:gap-12 md:p-12"
        >
            <div className="md:max-w-xs md:shrink-0">
                <Kicker>FAQ</Kicker>
                <h2 id="faq-title" className="text-3xl font-bold tracking-tight text-neutral-800">
                    Questions About Our Plans
                </h2>
                <p className="mt-3 text-lg leading-relaxed text-slate-600">
                    Quick answers about what each plan includes.
                </p>
            </div>

            <div className="flex-1 divide-y divide-slate-200 border-y border-slate-200">
                {faqs.map((item) => (
                    <details key={item.q} className="group">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-semibold text-neutral-800 transition-colors hover:text-cobalt-600 focus-visible:ring-2 focus-visible:ring-cobalt-500 focus-visible:outline-none [&::-webkit-details-marker]:hidden">
                            {item.q}
                            <FiPlus
                                aria-hidden="true"
                                className="size-5 shrink-0 text-cobalt-500 transition-transform group-open:rotate-45"
                            />
                        </summary>
                        <p className="max-w-2xl pb-5 leading-relaxed text-slate-600">{item.a}</p>
                    </details>
                ))}
            </div>
        </section>
    );
}
