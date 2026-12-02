import type { DemoInvoice } from "../invoice-tool/types";
import { BASE_PATH, DEMO_TODAY, client, plans } from "./data";
import type { UpgradeVersion } from "./upgradeVersion";

/* The invoice each paid plan opens in the invoice tool (/invoice-tool) when
   a free client upgrades from V2, V3 or V4: picking a plan takes them
   straight to its pay page, so they can pay there (card up to $500, or bank
   transfer, wire, Wise or PayPal, by the invoice tool's own rules).

   Enterprise is "Contact for pricing", so it has no invoice and stays a
   request to the account manager. Invoice numbers, dates, the billing email
   and the address are placeholders; prices and line details come from the
   2026 tiers sheet via `plans`. */

const formatDate = (iso: string, addDays = 0) => {
    const date = new Date(`${iso}T00:00:00Z`);
    date.setUTCDate(date.getUTCDate() + addDays);
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
    });
};

const toCents = (price: string) => Math.round(Number(price.replace(/[^0-9.]/g, "")) * 100);

export const planInvoiceToken = (planId: string) => `lt-${planId}`;

export const planInvoices: DemoInvoice[] = plans
    .filter((plan) => plan.price.startsWith("$"))
    .map((plan, i) => ({
        token: planInvoiceToken(plan.id),
        number: `GA-${21001 + i}`,
        email: "billing@terranova.example",
        company: client.name,
        title: `${plan.name} Plan`,
        issued: formatDate(DEMO_TODAY),
        due: formatDate(DEMO_TODAY, 14),
        lines: [
            {
                name: `${plan.name} plan`,
                // The tier's lead line and first highlight, from the sheet
                description: plan.features.slice(0, 2).join(" · "),
                qty: 1,
                priceCents: toCents(plan.price),
            },
        ],
        lateFees: [],
        paidCents: 0,
        billingAddress: {
            line1: "2120 University Avenue, Suite 300",
            city: "Berkeley",
            region: "CA",
            postalCode: "94704",
            country: "US",
        },
        scenario: `${plan.name} plan upgrade`,
        returnTo: { label: "Back to dashboard", href: BASE_PATH },
    }));

/** The pay page for a plan, or null when the plan has no invoice
 *  (Enterprise). `from` is the upgrade version the client came from, so the
 *  pay page's "Back to dashboard" returns to the same version. */
export const planInvoiceHref = (planId: string, from: UpgradeVersion) =>
    planInvoices.some((inv) => inv.token === planInvoiceToken(planId))
        ? `/invoice-tool/${planInvoiceToken(planId)}?from=${from}`
        : null;
