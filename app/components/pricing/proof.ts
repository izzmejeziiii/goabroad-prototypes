/* ------------------------------------------------------------------ */
/* Proof — copied word for word from goabroad.com/advertise             */
/* (gacom-next components/advertisePage, read 2026-12-09):              */
/*   stats        GlobalAudience.tsx ("Reach a Global, Engaged          */
/*                Audience"); labels sentence-cased                     */
/*   testimonials components/testimonial.tsx ("What Our Current         */
/*                Partners Have to Say")                                */
/* Refresh by re-reading those files.                                   */
/* ------------------------------------------------------------------ */

const PHOTO = (file: string) => `https://images.goabroad.com/image/upload/v1/images2/advertisePage/${file}`;

export const stats: { value: string; label: string }[] = [
    { value: "6 million", label: "Visitors every year" },
    { value: "15,000+", label: "Visitors a day" },
    { value: "10,000+", label: "Verified programs" },
    { value: "1,928", label: "Global partners" },
    { value: "29", label: "Years in service" },
];

export type Testimonial = {
    name: string;
    role: string;
    organization: string;
    photo: string;
    quote: string;
};

export const testimonials: Record<"greg" | "david" | "bill", Testimonial> = {
    greg: {
        name: "Greg Bows",
        role: "Founder",
        organization: "African Impact",
        photo: PHOTO("greg_bows.webp"),
        quote: "GoAbroad is a great platform for African Impact not only in helping reach a new audience but through the reviews helping bring our products to life for those who have not yet travelled with us. GoAbroad is consistently one of our top lead generating partnerships and a pleasure to work with.",
    },
    david: {
        name: "David Adams, Ph.D.",
        role: "President",
        organization: "Institute for Global Studies",
        photo: PHOTO("david_adams.webp"),
        quote: "My experience as an advertiser on GoAbroad has been overwhelmingly positive. As one of the first companies on their site in 1999, I have been consistently impressed with the personal touch I have received as a valued customer. I can heartily endorse GoAbroad for any company looking to get their materials in front of an eager student base.",
    },
    bill: {
        name: "Bill Goloski",
        role: "Marketing Communications Manager",
        organization: "University Studies Abroad Consortium",
        photo: PHOTO("bill_goloski.webp"),
        quote: "We really value our relationship with GoAbroad. From a marketing standpoint, the site continuously meets our needs — and given that the demographics of GoAbroad users match our desired audience, that’s some of the best news to share with stakeholders. It’s been a great lead generation tool for our nonprofit organization for close to 25 years. The platform has always been user-friendly and easy to update. Everyone that I’ve worked with has been proactive with deadlines, flexible with requests, and courteous when asked questions, which I greatly appreciate.",
    },
};
