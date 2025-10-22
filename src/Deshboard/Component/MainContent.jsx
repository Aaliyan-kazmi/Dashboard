import React from "react";
import Navbar from "./Navbar";
import PageContent from "./PageContent";
import { useMainHooks } from "../../hooks/ContextApi/ContextApi";

export default function MainContent() {
  const { Adjust_Sidebar, HorizontalWork } = useMainHooks();
  return (
    <div
      className={` ${
        Adjust_Sidebar
          ? "Main-Content mainContent-100-responsive"
          : " Main-full-Content mainContent-250-responsive "
      } ${HorizontalWork ? "" : "Main-Content-horizontal"}`}
    >
      <div className="deshboard-page-work">
        <Navbar />
        <PageContent />
      </div>
    </div>
  );
}
