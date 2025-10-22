import SideBar from "./UI/SideBar";
import MainDeshboard from "./UI/MainDeshboard";
import CustomizerSetting from "./UI/Setting/CustomizerSetting";
// icons
import { IoSettingsOutline } from "react-icons/io5";
import { useMainHooks } from "../hooks/ContextApi/ContextApi";

export default function Deshboards() {
  const { CustomizerTheme, setCustomizerTheme } = useMainHooks();
  const { NightMood } = useMainHooks();
  return (
    <div className={`Deshboard-inner ${NightMood ? "" : "dark-mode-heading"}`}>
      <div
        className={`layout-wrapper ${NightMood ? "" : "layout-wrapper__dark"}`}
      >
        <SideBar />
        <MainDeshboard />
        <CustomizerSetting />
        <div
          className="Setting_work"
          onClick={() => setCustomizerTheme(!CustomizerTheme)}
        >
          <IoSettingsOutline size={23} className="setting_theme" />
        </div>
      </div>
    </div>
  );
}
