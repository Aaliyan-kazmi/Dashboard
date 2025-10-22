import logo_light from "../../assets/Logo/logo-light.png";
import logo_dark from "../../assets/Logo/logo-dark.png";

import app_light_logo from "../../assets/Logo/logo-sm.png";
import { useState } from "react";

// icons
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { RiApps2Line } from "react-icons/ri";
import { BsWindowSidebar } from "react-icons/bs";
import { RiDashboard2Fill } from "react-icons/ri";

// contextAPI WORK
import { useMainHooks } from "../../hooks/ContextApi/ContextApi";

export default function SideBar() {
  const {
    Adjust_Sidebar,
    HorizontalWork,
    setHorizontalWork,
    Two_Column,
    mobile_menu,
    setmobile_menu,
  } = useMainHooks();

  const { NightMood, setNightMood, Color_Sidebar, Gradient_Color } =
    useMainHooks();
  const [According, setAccording] = useState("navitems_1");

  return (
    <div
      className={`SideBar ${Adjust_Sidebar ? "" : "SideBar_Removed"} 
      ${Adjust_Sidebar ? "" : "SideBar_active"}
      ${NightMood ? "" : "dark-bd-sidebar"}       
      ${HorizontalWork ? "" : "Horizontal_SideBar"} ${
        mobile_menu ? "" : "mobile_sidebar_1"
      }${Color_Sidebar === "color_1" ? "lightSideBar" : ""}
      ${Color_Sidebar === "color_3" ? "GradientSideBar" : ""}
      ${Gradient_Color === "Gradient001" ? "Gradient_1" : ""}
      ${Gradient_Color === "Gradient002" ? "Gradient_2" : ""}
      ${Gradient_Color === "Gradient003" ? "Gradient_3" : ""}`}
    >
      <div className="app-menu navbar-menu">
        <div className="flex justify-center w[100%]">
          {/* logo_hide_work */}
          <div className="Logo">
            {Color_Sidebar === "color_1" ? (
              <img src={logo_dark} alt="Velzon" className="velzon_logo_img" />
            ) : (
              <img src={logo_light} alt="Velzon" className="velzon_logo_img" />
            )}
          </div>
        </div>

        <div className="simplebar-content">
          <div className="menu-title">MENU</div>

          <li className="nav-item">
            <div
              className="nav-menu-link"
              onClick={() => setAccording("navitems_1")}
            >
              <div className="dashboard-line flex align[center]">
                <RiDashboard2Fill size={17} className="main_Icons" />
                <span>Deshboard</span>
              </div>
              <MdOutlineKeyboardArrowDown size={20} className="main_Icons" />
            </div>

            <div
              className={`menu-dropdown  ${
                According === "navitems_1"
                  ? "menu-dropdown_active_sidebar"
                  : null
              }`}
            >
              <ul className="nav-dropdown-menu">
                <li className="nav-item-dropDown ">
                  <span>Analytics</span>
                </li>
                <li className="nav-item-dropDown">
                  <span>CRM</span>
                </li>
                <li className="nav-item-dropDown nav_active">
                  <span className="">Ecommerce</span>
                </li>
                <li className="nav-item-dropDown">
                  <span>Crypto</span>
                </li>
                <li className="nav-item-dropDown">
                  <span>NFT</span>
                </li>
                <li className="nav-item-dropDown">
                  <span>job</span>
                </li>
                <li className="nav-item-dropDown">
                  <span>Blog</span>
                </li>
              </ul>
            </div>
          </li>

          {/* app section side bar */}
          <li className="nav-item">
            <div
              className="nav-menu-link "
              onClick={() => setAccording("navitems_2")}
            >
              <div className="dashboard-line flex align[center]">
                <RiApps2Line size={20} className="main_Icons" />
                <span>App</span>
              </div>
              <MdOutlineKeyboardArrowDown
                size={20}
                className="main_Icons rotate-270 "
              />
            </div>

            <div
              className={`menu-dropdown  ${
                According === "navitems_2"
                  ? "menu-dropdown_active_sidebar"
                  : null
              }`}
            >
              <ul className="nav-dropdown-menu">
                <li className="nav-item-dropDown">
                  <span>Analytics</span>
                </li>
                <li className="nav-item-dropDown">
                  <span>CRM</span>
                </li>
                <li className="nav-item-dropDown">
                  <span>Ecommerce</span>
                </li>
                <li className="nav-item-dropDown">
                  <span>Crypto</span>
                </li>
                <li className="nav-item-dropDown">
                  <span>NFT</span>
                </li>
                <li className="nav-item-dropDown">
                  <span>job</span>
                </li>
                <li className="nav-item-dropDown">
                  <span>Blog</span>
                </li>
              </ul>
            </div>
          </li>
          {/* layOut section side bar */}
          <li className="nav-item">
            <div
              className="nav-menu-link "
              onClick={() => setAccording("navitems_2")}
            >
              <div className="dashboard-line">
                <BsWindowSidebar size={17} className="main_Icons" />
                <span>Layout</span>
              </div>
              <h6 className="badge-Hot ">Hot</h6>
            </div>
            <div className="menu-dropdown hidden">
              <ul className="nav-dropdown-menu">
                <li className="nav-item-dropDown">
                  <span>Horizontal</span>
                </li>
                <li className="nav-item-dropDown">
                  <span>Detached</span>
                </li>
                <li className="nav-item-dropDown">
                  <span>Two Column</span>
                </li>
                <li className="nav-item-dropDown">
                  <span>Hovered</span>
                </li>
              </ul>
            </div>
          </li>
        </div>
      </div>
    </div>
  );
}
