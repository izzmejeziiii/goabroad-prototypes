import type { Metadata } from "next";
import LayoutSwitcher from "../components/pricing/layout-switcher";
import { toPricingLayout } from "../components/pricing/layouts";
import BoardLayout from "../components/pricing/layouts/board";
import BrandLayout from "../components/pricing/layouts/brand";
import GoAbroadLayout from "../components/pricing/layouts/goabroad";
import PanelsLayout from "../components/pricing/layouts/panels";
import TracksLayout from "../components/pricing/layouts/tracks";

export const metadata: Metadata = {
    title: "Pricing | GoAbroad Prototypes",
    description:
        "GoAbroad.com's listing plans for program providers — Basic, Trial, Starter, Standard, Enhanced and Enterprise — with every feature compared.",
};

/* Plans, prices and every feature come from the 2026 Package Tiers sheet
   (components/pricing/data.ts). Headings, leads, plan summaries, FAQ answers
   and button labels are prototype copy. ?layout= picks one of five layouts
   (components/pricing/layouts/index.ts). */
export default async function PricingPage({ searchParams }: { searchParams: Promise<{ layout?: string }> }) {
    const params = await searchParams;
    const layout = toPricingLayout(params.layout);

    return (
        <>
            {layout === "tracks" ? (
                <TracksLayout />
            ) : layout === "board" ? (
                <BoardLayout />
            ) : layout === "brand" ? (
                <BrandLayout />
            ) : layout === "panels" ? (
                <PanelsLayout />
            ) : (
                <GoAbroadLayout />
            )}
            <LayoutSwitcher current={layout} />
        </>
    );
}
