import React from "react";
import AsideBar from "../Component/AsideBar";
import MainContent from "../Component/MainContent";
import { useMainHooks } from "../../hooks/ContextApi/ContextApi";

export default function MainDeshboard() {
  const { NightMood, HorizontalWork } = useMainHooks();
  return (
    <div
      className={`MainDeshboard ${NightMood ? "" : "dark-bg-deshboard"} ${
        HorizontalWork ? "" : "Main-Content_horizontal"
      }`}
    >
      <AsideBar />
      <MainContent />

      
    </div>
  );
}
