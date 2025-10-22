import React, { use, useState } from "react";
import "./Navbar.css";

// images
import selling_1 from "../../assets/selling_products/img-1.png";
import { Notifacation_header } from "./Notifacation/Notifacation_header";
import UsAFlag from "../../assets/Flags/usFlag.svg";
import avatar_1 from "../../assets/avatar/avatar-1.jpg";
import githubIcon from "../../assets/Icons/github.png";
import Dark_logo from "../../assets/Logo/logo-dark.png";
import light_logo from "../../assets/Logo/logo-light.png";

// icons

import { HiMiniBars3CenterLeft } from "react-icons/hi2";
import { IoIosSearch } from "react-icons/io";
import { TbApps } from "react-icons/tb";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { RiFullscreenLine } from "react-icons/ri";
import { MdOutlineDarkMode } from "react-icons/md";
import { IoNotificationsOutline } from "react-icons/io5";
import { LiaLongArrowAltRightSolid } from "react-icons/lia";
import { MdFullscreenExit } from "react-icons/md";
import { LiaTimesSolid } from "react-icons/lia";
import { IoSettingsOutline } from "react-icons/io5";
import { IoSunnyOutline } from "react-icons/io5";
import { FaRegUserCircle } from "react-icons/fa";
import { MdOutlineMessage } from "react-icons/md";
import { FaRegCalendarCheck } from "react-icons/fa";
import { IoIosHelpBuoy } from "react-icons/io";
import { RiDashboard2Fill } from "react-icons/ri";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { RiApps2Line } from "react-icons/ri";
import { FiLayout } from "react-icons/fi";
import { FaRegCircleUser } from "react-icons/fa6";
import { RiPagesLine } from "react-icons/ri";
import { BsRocket } from "react-icons/bs";
import { RiPencilRuler2Line } from "react-icons/ri";
import { FiShoppingBag } from "react-icons/fi";
import { IoMdSearch } from "react-icons/io";
import { MdOutlineManageAccounts } from "react-icons/md";

// import useToggle
import useToggle from "../../useToggle";
import { useMainHooks } from "../../hooks/ContextApi/ContextApi";

export default function Navbar() {
  const [profile_dropDown, setprofile_dropDown] = useToggle(false);
  const [CardOpen, setCardOpen] = useToggle(false);
  const [NotifacationShow, setNotifacationShow] = useToggle(false);
  const [SearchbarShow, setSearchbarShow] = useToggle(true);
  const [ToggleApp, setToggleApp] = useToggle(false);
  const [isFullscreenLine, setIsFullscreenLine] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  // contextAPI work
  const {
    NightMood,
    setNightMood,
    Adjust_Sidebar,
    setAdjust_Sidebar,
    // setting Work
    Two_Column,
    setTwo_Column,
    HorizontalWork,
    setHorizontalWork,
    TopbarColor,
    setTopbarColor,
    mobile_menu,
    setmobile_menu,
    Flag_Language,
    setFlag_Language,
  } = useMainHooks();

  // TogglefullscreenLine

  const TogglefullscreenLine = () => {
    // console.log("syed");
    if (!document.fullscreenElement) {
      document.documentElement
        .requestFullscreen()
        .then(() => {
          setIsFullscreenLine(true);
        })
        .catch((err) => {
          console.error("Error entering fullscreen:", err);
        });
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreenLine(false);
      });
    }
  };

  return (
    <header
      className={`${Adjust_Sidebar ? "full_header" : "sidebar-Header  "} ${
        NightMood ? "" : "dark_bg_nav"
      }`}
    >
      <div
        className={`Page-topbar ${
          HorizontalWork ? "" : "Main-Content_horizontal"
        }`}
      >
        <div
          className={`navbar-leftside ${
            Adjust_Sidebar
              ? " navbar_set_sideBar Navbar_55_Responsive"
              : "navbar_set_asideBar Navbar_255_Responsive"
          } ${HorizontalWork ? "" : "Horizontal_navbar_set_sideBar"}
          `}
        >
          <div className={HorizontalWork ? "hidden" : "Horizontal-Logo"}>
            {NightMood ? (
              <img src={Dark_logo} alt="" />
            ) : (
              <img src={light_logo} alt="" />
            )}
          </div>

          <div
            className={`Arrow_Icon-left ${
              HorizontalWork ? "" : "HorizontalWork-none"
            }`}
            onClick={() => setAdjust_Sidebar(!Adjust_Sidebar)}
          >
            {Adjust_Sidebar ? (
              <HiMiniBars3CenterLeft size={22} className="MiniBars3Left" />
            ) : (
              <LiaLongArrowAltRightSolid size={30} className="MiniBars3Left" />
            )}
          </div>

          <div className="responsive_arrow">
            <LiaLongArrowAltRightSolid
              size={30}
              className="MiniBars3Left"
              onClick={() => setmobile_menu(!mobile_menu)}
            />
          </div>

          <div className={`Search_bar ${NightMood ? "" : "dark_search-bg"}`}>
            <IoIosSearch size={18} />
            <input
              type="text"
              placeholder="Search..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />

            <div
              className={`dropdown_searchbar ${
                searchValue ? "dropdown_searchbar_show" : ""
              } ${NightMood ? "" : "search-bg-dark"}`}
            >
              <div className="height_searchbar">
                <div>
                  <div className="dropdown-header_search">
                    <p>Recent Searches</p>
                  </div>
                  <div className="btn-soft-secondary_search">
                    <button className="setup_find">
                      how to setup
                      <IoMdSearch size={14} className="search_icons" />
                    </button>
                    <button className="setup_find">
                      button
                      <IoMdSearch size={14} className="search_icons" />
                    </button>
                  </div>
                </div>

                <div>
                  <div className="dropdown-header_search">
                    <p>Pages</p>
                  </div>
                  <div className="notify-item-search">
                    <div className="Analytics-Dashboard">
                      <MdOutlineManageAccounts
                        size={20}
                        className="account-settings"
                      />
                      <span className="text-muted">Analytics Dashboard</span>
                    </div>
                    <div className="Analytics-Dashboard">
                      <MdOutlineManageAccounts
                        size={20}
                        className="account-settings"
                      />

                      <span className="text-muted">My account settings </span>
                    </div>
                  </div>
                  <div className="dropdown-header_search">
                    <p>Members</p>
                  </div>
                  <div className="All_Members">
                    <div className="search_Members">
                      <img
                        src="https://themesbrand.com/velzon/html/default/assets/images/users/avatar-3.jpg"
                        alt=""
                      />
                      <div className="David_Grasso">
                        <h6>David Grasso</h6>
                        <span className="text-muted">Web Designer</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <ul className="Navbar-Rightside">
          <li className="topbar-head-dropdown search_bar_responsive">
            <IoIosSearch
              size={24}
              onClick={() => setSearchbarShow(!SearchbarShow)}
            />
            <div
              className={`search_dropDwon_bar ${
                SearchbarShow ? "" : "search_dropDwon_bar_active"
              }`}
            >
              <input type="text" placeholder="Search..." />
              <button>
                <IoIosSearch size={18} />
              </button>
            </div>
          </li>

          <li className="topbar-head-dropdown USAFlag">
            <div onClick={() => setFlag_Language(!Flag_Language)}>
              <img src={UsAFlag} alt="" />
            </div>
            <div
              className={`Flag_dropdown ${
                Flag_Language ? "" : "Flag_dropdown_active"
              } ${NightMood ? "" : "Flag_dropdown_dark"}`}
            >
              <div
                className="Language_country"
                onClick={() => changeLanguage("en")}
              >
                <img src={UsAFlag} alt="" />
                <p>English</p>
              </div>
              <div
                className="Language_country"
                onClick={() => changeLanguage("cn")}
              >
                <img src={UsAFlag} alt="" />
                <p>chinese</p>
              </div>
              <div className="Language_country">
                <img src={UsAFlag} alt="" />
                <p>spanish</p>
              </div>
              <div className="Language_country">
                <img src={UsAFlag} alt="" />
                <p>Arabic</p>
              </div>

              <div className="Language_country">
                <img src={UsAFlag} alt="" />
                <p>franch</p>
              </div>
            </div>
          </li>

          <li className="topbar-head-dropdown">
            <TbApps
              className="Navbar_icons"
              onClick={() => {
                setToggleApp(!ToggleApp);
              }}
            />
            <div
              className={`Dropdown-Navbar ${
                ToggleApp ? "Dropdown-Navbar-active" : ""
              }
                 ${NightMood ? "" : "Dropdown-Navbar-dark-bg"}`}
            >
              <div className="Web-All-App">
                <h5>Web App</h5>
                <button className="View-All-App">View All App</button>
              </div>
              <div className="All-app-icons">
                <div className="dropdown-icon-item">
                  <img src={githubIcon} alt="" />
                  <span>GitHub</span>
                </div>
                <div className="dropdown-icon-item">
                  <img
                    src="https://themesbrand.com/velzon/html/default/assets/images/brands/bitbucket.png"
                    alt="Bitbucket"
                  />
                  <span>Bitbucket</span>
                </div>
                <div className="dropdown-icon-item">
                  <img
                    src="https://themesbrand.com/velzon/html/default/assets/images/brands/dribbble.png"
                    alt="Dribbble"
                  />
                  <span>Dribbble</span>
                </div>
                <div className="dropdown-icon-item">
                  <img
                    src="https://themesbrand.com/velzon/html/default/assets/images/brands/dropbox.png"
                    alt="Dropbox"
                  />
                  <span>Dropbox</span>
                </div>
                <div className="dropdown-icon-item">
                  <img
                    src="https://themesbrand.com/velzon/html/default/assets/images/brands/mail_chimp.png"
                    alt="Mail-Chimp"
                  />
                  <span>Mail Chimp</span>
                </div>
                <div className="dropdown-icon-item">
                  <img
                    src="http://themesbrand.com/velzon/html/default/assets/images/brands/slack.png"
                    alt="Slack"
                  />
                  <span>Slack</span>
                </div>
              </div>
            </div>
          </li>

          <li className="topbar-head-dropdown">
            <HiOutlineShoppingBag
              className="Navbar_icons"
              onClick={() => setCardOpen(!CardOpen)}
            />
            <span className="notifations-Top"></span>

            <div
              className={`Cart_dropDown ${CardOpen ? "DropDown_Active" : ""} ${
                NightMood ? "" : "Dropdown-Navbar-dark-bg"
              }`}
            >
              <div className="cart_title">
                <h5>My Cart</h5>
                <span>5 items</span>
              </div>
              <div className="show-full-cart">
                <div className="item-cart-dropdown">
                  <div className="item-cart-data">
                    <div className="avatar-sm">
                      <img src={selling_1} alt="" className="selling-image" />
                    </div>
                    <div className="item-card-title">
                      <h5>Branded T-Shirts</h5>
                      <p className="text-muted">Quantity: 10 x $32</p>
                    </div>
                  </div>
                  <div className="cart_product-cut">
                    <h5>$450</h5>
                    <LiaTimesSolid className="TimeSolidOut" size={14} />
                  </div>
                </div>
                <div className="item-cart-dropdown">
                  <div className="item-cart-data">
                    <div className="avatar-sm">
                      <img src={selling_1} alt="" className="selling-image" />
                    </div>
                    <div className="item-card-title">
                      <h5>Branded T-Shirts</h5>
                      <p className="text-muted">Quantity: 10 x $32</p>
                    </div>
                  </div>
                  <div className="cart_product-cut">
                    <h5>$450</h5>
                    <LiaTimesSolid className="TimeSolidOut" size={14} />
                  </div>
                </div>
                <div className="item-cart-dropdown">
                  <div className="item-cart-data">
                    <div className="avatar-sm">
                      <img src={selling_1} alt="" className="selling-image" />
                    </div>
                    <div className="item-card-title">
                      <h5>Branded T-Shirts</h5>
                      <p className="text-muted">Quantity: 10 x $32</p>
                    </div>
                  </div>
                  <div className="cart_product-cut">
                    <h5>$450</h5>
                    <LiaTimesSolid className="TimeSolidOut" size={14} />
                  </div>
                </div>
                <div className="item-cart-dropdown">
                  <div className="item-cart-data">
                    <div className="avatar-sm">
                      <img src={selling_1} alt="" className="selling-image" />
                    </div>
                    <div className="item-card-title">
                      <h5>Branded T-Shirts</h5>
                      <p className="text-muted">Quantity: 10 x $32</p>
                    </div>
                  </div>
                  <div className="cart_product-cut">
                    <h5>$450</h5>
                    <LiaTimesSolid className="TimeSolidOut" size={14} />
                  </div>
                </div>
                <div className="item-cart-dropdown">
                  <div className="item-cart-data">
                    <div className="avatar-sm">
                      <img src={selling_1} alt="" className="selling-image" />
                    </div>
                    <div className="item-card-title">
                      <h5>Branded T-Shirts</h5>
                      <p className="text-muted">Quantity: 10 x $32</p>
                    </div>
                  </div>
                  <div className="cart_product-cut">
                    <h5>$450</h5>
                    <LiaTimesSolid className="TimeSolidOut" size={14} />
                  </div>
                </div>
              </div>
              <div className="total_checkout">
                <div className="total_price">
                  <h5>Total:</h5>
                  <h6>$3399.00</h6>
                </div>
                <button className="success-checkout-btn">Checkout</button>
              </div>
            </div>
          </li>

          <li className="topbar-head-dropdown" onClick={TogglefullscreenLine}>
            {isFullscreenLine ? (
              <MdFullscreenExit className="Navbar_icons" />
            ) : (
              <RiFullscreenLine className="Navbar_icons" />
            )}
          </li>

          <li
            className="topbar-head-dropdown"
            onClick={() => setNightMood(!NightMood)}
          >
            {NightMood ? (
              <MdOutlineDarkMode className="Navbar_icons" />
            ) : (
              <IoSunnyOutline className="Navbar_icons sun_rusing" />
            )}
          </li>

          <li className="topbar-head-dropdown">
            <IoNotificationsOutline
              className="Navbar_icons"
              onClick={() => setNotifacationShow(!NotifacationShow)}
            />
            {NotifacationShow ? <Notifacation_header /> : ""}
          </li>
          <div
            className={NightMood ? "User_Profile" : "dark-profolio-bg"}
            onClick={() => setprofile_dropDown(!profile_dropDown)}
          >
            <div className="user_data">
              <div className="UserImage">
                <img src={avatar_1} alt="" />
              </div>
              <div className={`UserData ${NightMood ? "" : "dark-userdata"}`}>
                <h3>Anna Adame</h3>
                <h5>Founder</h5>
              </div>
            </div>

            <div
              className={`user_profile_dropDown ${
                profile_dropDown ? "user_profile_dropDown_active" : ""
              }
                ${NightMood ? "" : "dark-profile_dropdown_bg"}
              `}
            >
              <div className="dropDown_header">
                <h6>Welcome Anna!</h6>
                <ul>
                  <li className="dropdown-item-profile">
                    <FaRegUserCircle size={15} className="text-muted" />
                    <span>Profile</span>
                  </li>
                  <li className="dropdown-item-profile">
                    <MdOutlineMessage size={15} className="text-muted" />
                    <span>Message</span>
                  </li>
                  <li className="dropdown-item-profile">
                    <FaRegCalendarCheck size={15} className="text-muted" />
                    <span>Taskboard</span>
                  </li>
                  <li className="dropdown-item-profile lastchild_profile">
                    <IoIosHelpBuoy size={15} className="text-muted" />
                    <span>Help</span>
                  </li>
                  <li className="dropdown-item-profile">
                    <FaRegUserCircle size={15} className="text-muted" />
                    <span className="Bannk_balance">
                      Balance : <h5>$5971.67</h5>
                    </span>
                  </li>
                  <li className="dropdown-item-profile">
                    <IoSettingsOutline size={17} className="text-muted" />
                    <span>Setting</span>
                  </li>
                  <li className="dropdown-item-profile">
                    <FaRegCalendarCheck size={15} className="text-muted" />
                    <span>Lock Screen</span>
                  </li>
                  <li className="dropdown-item-profile">
                    <IoIosHelpBuoy size={15} className="text-muted" />
                    <span>Logout</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </ul>
        {HorizontalWork ? "" : <Horizontal_2nd_navbar />}
      </div>

      {/* <button
        className="fakeButton"
        onClick={() => setHorizontalWork(!HorizontalWork)}
      >
        Horizontal BTN
      </button> */}
      {/* <button className="fakeButton" onClick={() => setTwo_Column(!Two_Column)}>
        2Two Column
      </button> */}
      {/* <button
        className="fakeButton"
        onClick={() => setBorderBoxed(!BorderBoxed)}
      >
        BorderBoxed
      </button> */}
      <div
        className={`Overlay ${mobile_menu ? "" : "Overlay_active"}`}
        onClick={() => setmobile_menu(!mobile_menu)}
      ></div>
    </header>
  );
}

function Horizontal_2nd_navbar() {
  const { NightMood } = useMainHooks();

  return (
    <div
      className={`horizontal__navbar ${NightMood ? "" : "custom-right-dark"}`}
    >
      <div className="horizontal_second_navbar">
        <div className="dropdown-custom-right">
          <ul>
            <li className="nav-item_Icon">
              <RiDashboard2Fill size={18} />

              <span>Deshboards</span>
              <MdOutlineKeyboardArrowDown size={20} />
              <div className="hover_dropdown">
                <ul>
                  <li className="hover_dropdown-list">Analytics</li>
                  <li className="hover_dropdown-list">CMR</li>
                  <li className="hover_dropdown-list">Ecommerce</li>
                  <li className="hover_dropdown-list">Crypto</li>
                  <li className="hover_dropdown-list">project</li>
                  <li className="hover_dropdown-list">NFT</li>
                  <li className="hover_dropdown-list">job</li>
                  <li className="hover_dropdown-list">blog</li>
                </ul>
              </div>
            </li>

            <li className="nav-item_Icon">
              <RiApps2Line size={20} />

              <span>app</span>
              <MdOutlineKeyboardArrowDown size={20} />
              <div className="hover_dropdown">
                <ul>
                  <li className="hover_dropdown-list">Analytics</li>
                  <li className="hover_dropdown-list">CMR</li>
                  <li className="hover_dropdown-list">Ecommerce</li>
                  <li className="hover_dropdown-list">Crypto</li>
                  <li className="hover_dropdown-list">project</li>
                  <li className="hover_dropdown-list">NFT</li>
                  <li className="hover_dropdown-list">job</li>
                  <li className="hover_dropdown-list">blog</li>
                </ul>
              </div>
            </li>
            <li className="nav-item_Icon">
              <FiLayout size={18} />
              <span>layout</span>
              <MdOutlineKeyboardArrowDown size={20} />
              <div className="hover_dropdown">
                <ul>
                  <li className="hover_dropdown-list">Analytics</li>
                  <li className="hover_dropdown-list">CMR</li>
                  <li className="hover_dropdown-list">Ecommerce</li>
                  <li className="hover_dropdown-list">Crypto</li>
                  <li className="hover_dropdown-list">project</li>
                  <li className="hover_dropdown-list">NFT</li>
                  <li className="hover_dropdown-list">job</li>
                  <li className="hover_dropdown-list">blog</li>
                </ul>
              </div>
            </li>
            <li className="nav-item_Icon">
              <RiPagesLine size={20} />
              <span>Page</span>
              <MdOutlineKeyboardArrowDown size={20} />
              <div className="hover_dropdown">
                <ul>
                  <li className="hover_dropdown-list">Analytics</li>
                  <li className="hover_dropdown-list">CMR</li>
                  <li className="hover_dropdown-list">Ecommerce</li>
                  <li className="hover_dropdown-list">Crypto</li>
                  <li className="hover_dropdown-list">project</li>
                  <li className="hover_dropdown-list">NFT</li>
                  <li className="hover_dropdown-list">job</li>
                  <li className="hover_dropdown-list">blog</li>
                </ul>
              </div>
            </li>
            <li className="nav-item_Icon">
              <FaRegCircleUser size={16} />

              <span>Authentication</span>
              <MdOutlineKeyboardArrowDown size={20} />
              <div className="hover_dropdown">
                <ul>
                  <li className="hover_dropdown-list">Analytics</li>
                  <li className="hover_dropdown-list">CMR</li>
                  <li className="hover_dropdown-list">Ecommerce</li>
                  <li className="hover_dropdown-list">Crypto</li>
                  <li className="hover_dropdown-list">project</li>
                  <li className="hover_dropdown-list">NFT</li>
                  <li className="hover_dropdown-list">job</li>
                  <li className="hover_dropdown-list">blog</li>
                </ul>
              </div>
            </li>
            <li className="nav-item_Icon">
              <BsRocket size={20} />
              <span>Landing</span>
              <MdOutlineKeyboardArrowDown size={20} />
              <div className="hover_dropdown">
                <ul>
                  <li className="hover_dropdown-list">Analytics</li>
                  <li className="hover_dropdown-list">CMR</li>
                  <li className="hover_dropdown-list">Ecommerce</li>
                  <li className="hover_dropdown-list">Crypto</li>
                  <li className="hover_dropdown-list">project</li>
                  <li className="hover_dropdown-list">NFT</li>
                  <li className="hover_dropdown-list">job</li>
                  <li className="hover_dropdown-list">blog</li>
                </ul>
              </div>
            </li>
            <li className="nav-item_Icon">
              <RiPencilRuler2Line size={18} />
              <span>Base UI</span>
              <MdOutlineKeyboardArrowDown size={20} />
              <div className="hover_dropdown">
                <ul>
                  <li className="hover_dropdown-list">Analytics</li>
                  <li className="hover_dropdown-list">CMR</li>
                  <li className="hover_dropdown-list">Ecommerce</li>
                  <li className="hover_dropdown-list">Crypto</li>
                  <li className="hover_dropdown-list">project</li>
                  <li className="hover_dropdown-list">NFT</li>
                  <li className="hover_dropdown-list">job</li>
                  <li className="hover_dropdown-list">blog</li>
                </ul>
              </div>
            </li>
            <li className="nav-item_Icon">
              <FiShoppingBag size={18} />
              <span>More</span>
              <MdOutlineKeyboardArrowDown size={20} />
              <div className="hover_dropdown">
                <ul>
                  <li className="hover_dropdown-list">Analytics</li>
                  <li className="hover_dropdown-list">CMR</li>
                  <li className="hover_dropdown-list">Ecommerce</li>
                  <li className="hover_dropdown-list">Crypto</li>
                  <li className="hover_dropdown-list">project</li>
                  <li className="hover_dropdown-list">NFT</li>
                  <li className="hover_dropdown-list">job</li>
                  <li className="hover_dropdown-list">blog</li>
                </ul>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
