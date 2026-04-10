export type CompanyEntry = {
  name: string;
  /** Local file under public/images/logos/ (.png, .jpeg, .svg) */
  logo: string;
};

/** Only brands with a real logo asset under `public/images/logos/` (e.g. `.jpeg`). */
export const COMPANIES: CompanyEntry[] = [
  { name: "Square Yards", logo: "/images/logos/square-yards.jpeg" },
  { name: "Urban Money", logo: "/images/logos/urban-money.jpeg" },
  { name: "Interior Company", logo: "/images/logos/interior-company.jpeg" },
  { name: "Azuro", logo: "/images/logos/azuro.jpeg" },
  { name: "PropsAMC", logo: "/images/logos/propsamc.jpeg" },
  { name: "PropVR", logo: "/images/logos/propvr.jpeg" },
  { name: "Square Connect", logo: "/images/logos/square-connect.jpeg" },
  { name: "Patanjali", logo: "/images/logos/patanjali.jpeg" },
];
