import React from "react";
import logo_sm from "../../assets/Logo/logo-sm.png";

// icons
import { RiDashboard2Fill } from "react-icons/ri";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
// import { AiOutlineAppstore } from "react-icons/ai";
import { RiApps2Line } from "react-icons/ri";
import { FiLayout } from "react-icons/fi";
import { FaRegCircleUser } from "react-icons/fa6";
import { RiPagesLine } from "react-icons/ri";
import { IoShareSocialOutline } from "react-icons/io5";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FiPieChart } from "react-icons/fi";
import { useMainHooks } from "../../hooks/ContextApi/ContextApi";
export default function AsideBar() {
  const { NightMood, HorizontalWork, setHorizontalWork } = useMainHooks();
  return (
    <aside
      className={`aside_Bar ${NightMood ? "" : "menu-bg-dark"} ${
        HorizontalWork ? "" : "Horizontal_asideBar"
      }`}
    >
      <div className={`asider_bar_logo ${NightMood ? "" : "menu-bg-dark"}`}>
        <div className="logo_sm_asider">
          <img src={logo_sm} alt="logo_sm" />
        </div>
      </div>
      <div className="navbar-brand-box ">
        <ul className="flex flex-col items-cente">
          <div className="aside-desh-brand">
            <li>
              <RiDashboard2Fill className="deshboardIcon aside_icons-light" />
            </li>
            <div
              className={`DropDown_aside ${NightMood ? "" : "menu-bg-dark"}`}
            >
              <div className="flex justify-between items-center text-white">
                <h2 className="text-[15px]">Dashboard</h2>
                <MdOutlineKeyboardArrowDown size={20} className="main_Icons" />
              </div>
              <ul className="hover_aside_bar">
                <li>Analytics</li>
                <li>CRM</li>
                <li>Ecommerce</li>
                <li>Crypto</li>
                <li>NFT</li>
                <li>job</li>
                <li>Blog</li>
              </ul>
            </div>
          </div>

          <div className="aside-desh-brand">
            <li>
              <RiApps2Line className="deshboardIcon aside_icons-light" />
            </li>
            <div
              className={`DropDown_aside ${NightMood ? "" : "menu-bg-dark"}`}
            >
              <div className="flex justify-between items-center text-white">
                <h2 className="text-[15px]">Dashboard</h2>
                <MdOutlineKeyboardArrowDown size={20} className="main_Icons" />
              </div>
              <ul className="hover_aside_bar">
                <li>Analytics</li>
                <li>CRM</li>
                <li>Ecommerce</li>
                <li>Crypto</li>
                <li>NFT</li>
                <li>job</li>
                <li>Blog</li>
              </ul>
            </div>
          </div>

          <div className="aside-desh-brand">
            <li>
              <FiLayout className="deshboardIcon aside_icons-light" />
            </li>
            <div
              className={`DropDown_aside ${NightMood ? "" : "menu-bg-dark"}`}
            >
              <div className="flex justify-between items-center text-white">
                <h2 className="text-[15px]">Dashboard</h2>
                <MdOutlineKeyboardArrowDown size={20} className="main_Icons" />
              </div>
              <ul className="hover_aside_bar">
                <li>Analytics</li>
                <li>CRM</li>
                <li>Ecommerce</li>
                <li>Crypto</li>
                <li>NFT</li>
                <li>job</li>
                <li>Blog</li>
              </ul>
            </div>
          </div>

          <div className="aside-desh-brand">
            <li>
              <RiPagesLine className="deshboardIcon aside_icons-light" />
            </li>
            <div
              className={`DropDown_aside ${NightMood ? "" : "menu-bg-dark"}`}
            >
              <div className="flex justify-between items-center text-white">
                <h2 className="text-[15px]">Dashboard</h2>
                <MdOutlineKeyboardArrowDown size={20} className="main_Icons" />
              </div>
              <ul className="hover_aside_bar">
                <li>Analytics</li>
                <li>CRM</li>
                <li>Ecommerce</li>
                <li>Crypto</li>
                <li>NFT</li>
                <li>job</li>
                <li>Blog</li>
              </ul>
            </div>
          </div>

          <div className="aside-desh-brand">
            <li>
              <IoShareSocialOutline className="deshboardIcon aside_icons-light" />
            </li>
            <div
              className={`DropDown_aside ${NightMood ? "" : "menu-bg-dark"}`}
            >
              <div className="flex justify-between items-center text-white">
                <h2 className="text-[15px]">Dashboard</h2>
                <MdOutlineKeyboardArrowDown size={20} className="main_Icons" />
              </div>
              <ul className="hover_aside_bar">
                <li>Analytics</li>
                <li>CRM</li>
                <li>Ecommerce</li>
                <li>Crypto</li>
                <li>NFT</li>
                <li>job</li>
                <li>Blog</li>
              </ul>
            </div>
          </div>

          <div className="aside-desh-brand">
            <li>
              <FaRegCircleUser
                size={18}
                className="deshboardIcon aside_icons-light"
              />
            </li>
            <div
              className={`DropDown_aside ${NightMood ? "" : "menu-bg-dark"}`}
            >
              <div className="flex justify-between items-center text-white">
                <h2 className="text-[15px]">Dashboard</h2>
                <MdOutlineKeyboardArrowDown size={20} className="main_Icons" />
              </div>
              <ul className="hover_aside_bar">
                <li>Analytics</li>
                <li>CRM</li>
                <li>Ecommerce</li>
                <li>Crypto</li>
                <li>NFT</li>
                <li>job</li>
                <li>Blog</li>
              </ul>
            </div>
          </div>

          <div className="aside-desh-brand">
            <li>
              <FaMapMarkerAlt
                size={18}
                className="deshboardIcon aside_icons-light"
              />
            </li>
            <div
              className={`DropDown_aside ${NightMood ? "" : "menu-bg-dark"}`}
            >
              <div className="flex justify-between items-center text-white">
                <h2 className="text-[15px]">Dashboard</h2>
                <MdOutlineKeyboardArrowDown size={20} className="main_Icons" />
              </div>
              <ul className="hover_aside_bar">
                <li>Analytics</li>
                <li>CRM</li>
                <li>Ecommerce</li>
                <li>Crypto</li>
                <li>NFT</li>
                <li>job</li>
                <li>Blog</li>
              </ul>
            </div>
          </div>

          <div className="aside-desh-brand">
            <li>
              <FiPieChart
                size={18}
                className="deshboardIcon aside_icons-light"
              />
            </li>
            <div
              className={`DropDown_aside ${NightMood ? "" : "menu-bg-dark"}`}
            >
              <div className="flex justify-between items-center text-white">
                <h2 className="text-[15px]">Dashboard</h2>
                <MdOutlineKeyboardArrowDown size={20} className="main_Icons" />
              </div>
              <ul className="hover_aside_bar">
                <li>Analytics</li>
                <li>CRM</li>
                <li>Ecommerce</li>
                <li>Crypto</li>
                <li>NFT</li>
                <li>job</li>
                <li>Blog</li>
              </ul>
            </div>
          </div>

          <div className="aside-desh-brand">
            <li>
              <RiPagesLine className="deshboardIcon aside_icons-light" />
            </li>
            <div
              className={`DropDown_aside ${NightMood ? "" : "menu-bg-dark"}`}
            >
              <div className="flex justify-between items-center text-white">
                <h2 className="text-[15px]">Dashboard</h2>
                <MdOutlineKeyboardArrowDown size={20} className="main_Icons" />
              </div>
              <ul className="hover_aside_bar">
                <li>Analytics</li>
                <li>CRM</li>
                <li>Ecommerce</li>
                <li>Crypto</li>
                <li>NFT</li>
                <li>job</li>
                <li>Blog</li>
              </ul>
            </div>
          </div>

          <div className="aside-desh-brand">
            <li>
              <IoShareSocialOutline className="deshboardIcon aside_icons-light" />
            </li>
            <div
              className={`DropDown_aside ${NightMood ? "" : "menu-bg-dark"}`}
            >
              <div className="flex justify-between items-center text-white">
                <h2 className="text-[15px]">Dashboard</h2>
                <MdOutlineKeyboardArrowDown size={20} className="main_Icons" />
              </div>
              <ul className="hover_aside_bar">
                <li>Analytics</li>
                <li>CRM</li>
                <li>Ecommerce</li>
                <li>Crypto</li>
                <li>NFT</li>
                <li>job</li>
                <li>Blog</li>
              </ul>
            </div>
          </div>

          <div className="aside-desh-brand">
            <li>
              <FaRegCircleUser
                size={18}
                className="deshboardIcon aside_icons-light"
              />
            </li>
            <div
              className={`DropDown_aside ${NightMood ? "" : "menu-bg-dark"}`}
            >
              <div className="flex justify-between items-center text-white">
                <h2 className="text-[15px]">Dashboard</h2>
                <MdOutlineKeyboardArrowDown size={20} className="main_Icons" />
              </div>
              <ul className="hover_aside_bar">
                <li>Analytics</li>
                <li>CRM</li>
                <li>Ecommerce</li>
                <li>Crypto</li>
                <li>NFT</li>
                <li>job</li>
                <li>Blog</li>
              </ul>
            </div>
          </div>

          <div className="aside-desh-brand">
            <li>
              <FaMapMarkerAlt
                size={18}
                className="deshboardIcon aside_icons-light"
              />
            </li>
            <div
              className={`DropDown_aside ${NightMood ? "" : "menu-bg-dark"}`}
            >
              <div className="flex justify-between items-center text-white">
                <h2 className="text-[15px]">Dashboard</h2>
                <MdOutlineKeyboardArrowDown size={20} className="main_Icons" />
              </div>
              <ul className="hover_aside_bar">
                <li>Analytics</li>
                <li>CRM</li>
                <li>Ecommerce</li>
                <li>Crypto</li>
                <li>NFT</li>
                <li>job</li>
                <li>Blog</li>
              </ul>
            </div>
          </div>

          <div className="aside-desh-brand">
            <li>
              <FiPieChart
                size={18}
                className="deshboardIcon aside_icons-light"
              />
            </li>
            <div
              className={`DropDown_aside ${NightMood ? "" : "menu-bg-dark"}`}
            >
              <div className="flex justify-between items-center text-white">
                <h2 className="text-[15px]">Dashboard</h2>
                <MdOutlineKeyboardArrowDown size={20} className="main_Icons" />
              </div>
              <ul className="hover_aside_bar">
                <li>Analytics</li>
                <li>CRM</li>
                <li>Ecommerce</li>
                <li>Crypto</li>
                <li>NFT</li>
                <li>job</li>
                <li>Blog</li>
              </ul>
            </div>
          </div>
        </ul>
      </div>
    </aside>
  );
}
