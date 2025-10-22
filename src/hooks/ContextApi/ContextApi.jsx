import { createContext, use, useContext, useState } from "react";
import useToggle from "../../useToggle.jsx";

export const BioContext = createContext();

export const BioProvider = ({ children }) => {
  const [Adjust_Sidebar, setAdjust_Sidebar] = useToggle(true);
  const [RecentActivityShow, setRecentActivityShow] = useToggle(true);
  const [NightMood, setNightMood] = useToggle(true);
  const [CustomizerTheme, setCustomizerTheme] = useToggle(false);
  const [HorizontalWork, setHorizontalWork] = useState("vertical001");
  const [Two_Column, setTwo_Column] = useToggle(true);
  const [BorderBoxed, setBorderBoxed] = useToggle(true);
  const [TopbarColor, setTopbarColor] = useToggle(true);
  const [mobile_menu, setmobile_menu] = useToggle(true);
  const [PreloaderEnable, setPreloaderEnable] = useToggle(true);
  const [Flag_Language, setFlag_Language] = useToggle(true);
  const [Color_Sidebar, setColor_Sidebar] = useState("color_2");
  const [Gradient_Color, setGradient_Color] = useState("Gradient_001");
  // const [vertical_horizontal, setvertical_horizontal] = ;

  return (
    <BioContext.Provider
      value={{
        Adjust_Sidebar,
        setAdjust_Sidebar,
        RecentActivityShow,
        setRecentActivityShow,
        NightMood,
        setNightMood,
        CustomizerTheme,
        setCustomizerTheme,
        HorizontalWork,
        setHorizontalWork,
        Two_Column,
        setTwo_Column,
        BorderBoxed,
        setBorderBoxed,
        TopbarColor,
        setTopbarColor,
        mobile_menu,
        setmobile_menu,
        setPreloaderEnable,
        PreloaderEnable,
        Flag_Language,
        setFlag_Language,
        Color_Sidebar,
        setColor_Sidebar,
        Gradient_Color,
        setGradient_Color,
      }}
    >
      {children}
    </BioContext.Provider>
  );
};

export const useMainHooks = () => useContext(BioContext);
