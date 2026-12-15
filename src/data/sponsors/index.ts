export interface Sponsor {
  id: string
  name: string
  category?: string
  description?: string
  websiteUrl?: string
  logoUrl?: string
}

const sponsors: Sponsor[] = [
  {
    id: "purequad",
    name: "PureQuad",
    category: "Money",
    websiteUrl: "https://www.purequad.com/",
    logoUrl: "/purequad-logo.svg",
  },
  {
    id: "fimm",
    name: "FIMM",
    category: "Academic",
    websiteUrl: "http://www.mecanica.pub.ro/new/",
    logoUrl: "/fimm-logo.svg",
  },
  {
    id: "tech-con",
    name: "Tech-Con",
    category: "Products",
    websiteUrl: "https://tech-con.ro/en/",
    logoUrl: "/tech-con-logo.svg",
  },
  {
    id: "nxp",
    name: "NXP",
    category: "Products",
    websiteUrl: "https://www.nxp.com/",
    logoUrl: "/nxp-logo.svg",
  },
  {
    id: "kiwisolar",
    name: "Kiwi Solar",
    category: "Products",
    websiteUrl: "https://kiwisolar.ro/",
    logoUrl: "/kiwi-solar-logo.svg",
  },
  {
    id: "mouser",
    name: "Mouser",
    category: "Discount",
    websiteUrl: "https://ro.mouser.com/",
    logoUrl: "/mouser-logo.svg",
  },
  {
    id: "campus",
    name: "CAMPUS",
    category: "Academic",
    logoUrl: "/campus-logo-full.svg",
  },
  {
    id: "aft",
    name: "AFT",
    category: "Technical",
    logoUrl: "/aft-logo.svg",
  },
  {
    id: "agora-robotics",
    name: "Agora Robotics",
    category: "Technical",
    logoUrl: "/agora-robotics-logo.svg",
  },
]

export default sponsors
