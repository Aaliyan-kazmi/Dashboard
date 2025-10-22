  import { HiOutlineCurrencyBangladeshi } from "react-icons/hi2";
  import { RiApps2Line } from "react-icons/ri";
  import { BsWindowSidebar } from "react-icons/bs";

  export const sidebarSections = [
    {
      section: "MENU",
      id: 1,
      nametitle: "Dashboard",
      icon: HiOutlineCurrencyBangladeshi,
      dropdown: [
        { name: "Analyticssss" },
        { name: "CRM" },
        { name: "Ecommerce", active: true },
        { name: "Crypto" },
        { name: "NFT" },
        { name: "Job" },
        { name: "Blog" },
      ],
    },
    {
      section: "MENU",
      id: 2,
      nametitle: "Dashboard 2",
      icon: RiApps2Line,
      dropdown: [
        { name: "Analyticssss" },
        { name: "CRM" },
        { name: "Ecommerce", active: true },
        { name: "Crypto" },
        { name: "NFT" },
        { name: "Job" },
        { name: "Blog" },
      ],
    },
    {
      section: "MENU",
      id: 3,
      nametitle: "Dashboard 3",
      icon: BsWindowSidebar,
      dropdown: [
        { name: "Analyticssss" },
        { name: "CRM" },
        { name: "Ecommerce", active: true },
        { name: "Crypto" },
        { name: "NFT" },
        { name: "Job" },
        { name: "Blog" },
      ],
    },
  ];
