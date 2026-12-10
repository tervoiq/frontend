export const sectionLinks = [
  { id: "home", label: "Home" },
  { id: "features", label: "Features" },
  { id: "pricing", label: "Pricing" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sectionLinks)[number]["id"];

export const company = {
  name: "Tervoiq Technologies (Pvt) Ltd.",
  founded: "12 February 2024",
  offices: [
    { label: "SL office", address: "103, Stanley Road, Jaffna, Northern Province, Sri Lanka" },
    { label: "USA office", address: "600 Wilshire Boulevard, Los Angeles, CA 90017, USA" },
  ],
  phones: [
    { label: "SL business phone", value: "+94 21 555 0529", href: "tel:+94215550529" },
    { label: "USA business phone", value: "+1 253 338 1614", href: "tel:+12533381614" },
  ],
  phone: "+94 21 555 0529",
  phoneHref: "tel:+94215550529",
  website: "https://tervoiq.com/",
};
