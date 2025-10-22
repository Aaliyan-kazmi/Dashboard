import React, { useState } from "react";
import "../Navbar.css";

// icons
import { GoVerified } from "react-icons/go";
import { MdOutlineWatchLater } from "react-icons/md";
import { LuShoppingCart } from "react-icons/lu";
import { MdOutlineStar } from "react-icons/md";
import { MdOutlineStarHalf } from "react-icons/md";
import { useMainHooks } from "../../../hooks/ContextApi/ContextApi";

export function Notifacation_header() {
  const [notificationTab, setNotificationTab] = useState("tab1");

  return (
    <div className="Notifications_dropdown">
      <div className="header-notification">
        <div className="notifi_heading">
          <h5>notifications</h5>
          <span>4 New</span>
        </div>
        <div className="allmessage_tabs">
          <div className="All_message-nav">
            <ul>
              <li
                className={`nav-item-waves ${
                  notificationTab === "tab1" ? "nav-item-waves_active" : null
                }`}
                onClick={() => setNotificationTab("tab1")}
              >
                All (4)
              </li>
              <li
                className={`nav-item-waves ${
                  notificationTab === "tab2" ? "nav-item-waves_active" : null
                }`}
                onClick={() => setNotificationTab("tab2")}
              >
                Message
              </li>

              <li
                className={`nav-item-waves ${
                  notificationTab === "tab3" ? "nav-item-waves_active" : null
                }`}
                onClick={() => setNotificationTab("tab3")}
              >
                Alerts
              </li>
            </ul>
          </div>
          <div className="message_length-set">
            <div
              className={`message_conversation ${
                notificationTab === "tab1" ? "message_conversation_active" : ""
              }`}
            >
              <div className="simplebar-content-sms">
                <div className="messageicons">
                  <GoVerified size={14} className="side-icon_noti" />
                </div>
                <p>
                  Your <b>Elite</b>
                  author Graphic Optimization reward is ready!
                  <h6 className="time-message">
                    <MdOutlineWatchLater size={11} />
                    Just 30 sec AGO
                  </h6>
                </p>
                <div className="input_checkbox">
                  <input type="checkbox" name="" id="" />
                </div>
              </div>
              <div className="simplebar-content-sms">
                <div className="messageicons">
                  <GoVerified size={14} className="side-icon_noti" />
                </div>
                <p>
                  Your <b>Elite</b>
                  author Graphic Optimization reward is ready!
                  <h6 className="time-message">
                    <MdOutlineWatchLater size={11} />
                    Just 30 sec AGO
                  </h6>
                </p>
                <div className="input_checkbox">
                  <input type="checkbox" name="" id="" />
                </div>
              </div>
            </div>
            <div
              className={`message_tab${
                notificationTab === "tab2" ? "message_conversation_active" : ""
              }`}
            >
              <div className="simplebar-content-sms  simplebar-content-Message">
                <div className="messageicons">
                  <img
                    src="https://themesbrand.com/velzon/html/default/assets/images/users/avatar-3.jpg"
                    alt=""
                  />
                </div>
                <div className="James-Lemire-name">
                  <h5>James Lemire</h5>
                  <p>
                    We talked about a project on linkedin.
                    <h6 className="time-message">
                      <MdOutlineWatchLater size={11} />
                      Just 30 sec AGO
                    </h6>
                  </p>
                </div>

                <div className="input_checkbox">
                  <input type="checkbox" name="" id="" />
                </div>
              </div>
              <div className="simplebar-content-sms  simplebar-content-Message">
                <div className="messageicons">
                  <img
                    src="https://themesbrand.com/velzon/html/default/assets/images/users/avatar-3.jpg"
                    alt=""
                  />
                </div>
                <div className="James-Lemire-name">
                  <h5>James Lemire</h5>
                  <p>
                    We talked about a project on linkedin.
                    <h6 className="time-message">
                      <MdOutlineWatchLater size={11} />
                      Just 30 sec AGO
                    </h6>
                  </p>
                </div>

                <div className="input_checkbox">
                  <input type="checkbox" name="" id="" />
                </div>
              </div>
              <div className="simplebar-content-sms  simplebar-content-Message">
                <div className="messageicons">
                  <img
                    src="https://themesbrand.com/velzon/html/default/assets/images/users/avatar-3.jpg"
                    alt=""
                  />
                </div>
                <div className="James-Lemire-name">
                  <h5>James Lemire</h5>
                  <p>
                    We talked about a project on linkedin.
                    <h6 className="time-message">
                      <MdOutlineWatchLater size={11} />
                      Just 30 sec AGO
                    </h6>
                  </p>
                </div>

                <div className="input_checkbox">
                  <input type="checkbox" name="" id="" />
                </div>
              </div>
              <div className="simplebar-content-sms  simplebar-content-Message">
                <div className="messageicons">
                  <img
                    src="https://themesbrand.com/velzon/html/default/assets/images/users/avatar-3.jpg"
                    alt=""
                  />
                </div>
                <div className="James-Lemire-name">
                  <h5>James Lemire</h5>
                  <p>
                    We talked about a project on linkedin.
                    <h6 className="time-message">
                      <MdOutlineWatchLater size={11} />
                      Just 30 sec AGO
                    </h6>
                  </p>
                </div>

                <div className="input_checkbox">
                  <input type="checkbox" name="" id="" />
                </div>
              </div>
              <div className="simplebar-content-sms  simplebar-content-Message">
                <div className="messageicons">
                  <img
                    src="https://themesbrand.com/velzon/html/default/assets/images/users/avatar-3.jpg"
                    alt=""
                  />
                </div>
                <div className="James-Lemire-name">
                  <h5>James Lemire</h5>
                  <p>
                    We talked about a project on linkedin.
                    <h6 className="time-message">
                      <MdOutlineWatchLater size={11} />
                      Just 30 sec AGO
                    </h6>
                  </p>
                </div>

                <div className="input_checkbox">
                  <input type="checkbox" name="" id="" />
                </div>
              </div>
              <div className="simplebar-content-sms  simplebar-content-Message">
                <div className="messageicons">
                  <img
                    src="https://themesbrand.com/velzon/html/default/assets/images/users/avatar-3.jpg"
                    alt=""
                  />
                </div>
                <div className="James-Lemire-name">
                  <h5>James Lemire</h5>
                  <p>
                    We talked about a project on linkedin.
                    <h6 className="time-message">
                      <MdOutlineWatchLater size={11} />
                      Just 30 sec AGO
                    </h6>
                  </p>
                </div>

                <div className="input_checkbox">
                  <input type="checkbox" name="" id="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Recent_Activity() {
  const { RecentActivityShow, setRecentActivityShow, NightMood } =
    useMainHooks();
  return (
    <div>
      <div
        className={`Overlay  ${RecentActivityShow ? "" : "Overlay_active"}`}
        onClick={() => setRecentActivityShow(!RecentActivityShow)}
      ></div>
      <div
        className={`Recent_Activity ${
          RecentActivityShow ? "" : "Recent_Activity_active"
        }`}
      >
        <div
          className={`Recent_Activity_Area ${NightMood ? "" : "menu-bg-dark"}`}
        >
          <div className="Recent_Activity-tittle">
            <h2>Recent Activity</h2>
          </div>
          <div className="acitivity-timeline">
            <div className="acitivity-item">
              <div className="activie_icon">
                <LuShoppingCart size={14} />
              </div>
              <div className="recent_Purchase">
                <h4>Purchase by James Price</h4>
                <p className="text-muted">Product noise evolve smartwatch</p>
                <small className="text-muted">02:14 PM Today</small>
              </div>
            </div>
            <div className="acitivity-item">
              <div className="activie_icon">
                <LuShoppingCart size={14} />
              </div>
              <div className="recent_Purchase">
                <h4>Added new style collection</h4>
                <p className="text-muted">By Nesta Technologies</p>
                <div className="acitivity_images">
                  <img
                    src="https://themesbrand.com/velzon/html/default/assets/images/products/img-8.png"
                    alt=""
                    className="Recent_product_image"
                  />
                  <img
                    src="https://themesbrand.com/velzon/html/default/assets/images/products/img-2.png"
                    alt=""
                    className="Recent_product_image"
                  />
                  <img
                    src="https://themesbrand.com/velzon/html/default/assets/images/products/img-10.png"
                    alt=""
                    className="Recent_product_image"
                  />
                </div>
                <small className="text-muted">02:14 PM Today</small>
              </div>
            </div>

            <div className="acitivity-item">
              <div className="activie_icon">
                <LuShoppingCart size={14} />
              </div>
              <div className="recent_Purchase">
                <h4>Purchase by James Price</h4>
                <p className="text-muted">Product noise evolve smartwatch</p>
                <small className="text-muted">02:14 PM Today</small>
              </div>
            </div>
            <div className="acitivity-item">
              <div className="activie_icon">
                <LuShoppingCart size={14} />
              </div>
              <div className="recent_Purchase">
                <h4>Purchase by James Price</h4>
                <p className="text-muted">Product noise evolve smartwatch</p>
                <small className="text-muted">02:14 PM Today</small>
              </div>
            </div>
            <div className="acitivity-item">
              <div className="activie_icon">
                <LuShoppingCart size={14} />
              </div>
              <div className="recent_Purchase">
                <h4>Purchase by James Price</h4>
                <p className="text-muted">Product noise evolve smartwatch</p>
                <small className="text-muted">02:14 PM Today</small>
              </div>
            </div>
            <div className="acitivity-item">
              <div className="activie_icon">
                <LuShoppingCart size={14} />
              </div>
              <div className="recent_Purchase">
                <h4>Purchase by James Price</h4>
                <p className="text-muted">Product noise evolve smartwatch</p>
                <small className="text-muted">02:14 PM Today</small>
              </div>
            </div>
            <div className="acitivity-item">
              <div className="activie_icon">
                <LuShoppingCart size={14} />
              </div>
              <div className="recent_Purchase">
                <h4>Purchase by James Price</h4>
                <p className="text-muted">Product noise evolve smartwatch</p>
                <small className="text-muted">02:14 PM Today</small>
              </div>
            </div>
          </div>
          <div className="Top-Categories">
            <h4>Top 10 Categories</h4>
            <ol>
              <li>
                <p>
                  Mobile & Accessories <span>(10,294)</span>
                </p>
              </li>
              <li>
                <p>
                  Mobile & Accessories <span>(10,294)</span>
                </p>
              </li>
              <li>
                <p>
                  Mobile & Accessories <span>(10,294)</span>
                </p>
              </li>
              <li>
                <p>
                  Mobile & Accessories <span>(10,294)</span>
                </p>
              </li>
              <li>
                <p>
                  Mobile & Accessories <span>(10,294)</span>
                </p>
              </li>
              <li>
                <p>
                  Mobile & Accessories <span>(10,294)</span>
                </p>
              </li>
              <li>
                <p>
                  Mobile & Accessories <span>(10,294)</span>
                </p>
              </li>
              <li>
                <p>
                  Mobile & Accessories <span>(10,294)</span>
                </p>
              </li>
              <li>
                <p>
                  Mobile & Accessories <span>(10,294)</span>
                </p>
              </li>
              <li>
                <p>
                  Mobile & Accessories <span>(10,294)</span>
                </p>
              </li>
            </ol>
            <button className="View-All-catagories">View All catagories</button>
            <div className="Customer-Reviews">
              <h1>Customer Reviews</h1>
              <div className="reviews-Rating">
                <span>
                  <MdOutlineStar size={20} className="Star-rating" />
                  <MdOutlineStar size={20} className="Star-rating" />
                  <MdOutlineStar size={20} className="Star-rating" />
                  <MdOutlineStar size={20} className="Star-rating" />
                  <MdOutlineStarHalf size={20} className="Star-rating" />
                </span>
                <p>4.5 out of 5</p>
              </div>
              <p className=" Totals-reviews">
                Total <b>5.50k</b> reviews
              </p>
              <div className="rating_progress">
                <div className="progress-section">
                  <h5>5 star</h5>
                  <div className="progress-bg">
                    <div
                      className="progress-bar"
                      style={{ width: "50%", background: "rgb(10 179 156)" }}
                    ></div>
                  </div>
                  <p>2758</p>
                </div>
                <div className="progress-section">
                  <h5>4 star</h5>
                  <div className="progress-bg">
                    <div
                      className="progress-bar"
                      style={{ width: "29%", background: "rgb(10 179 156)" }}
                    ></div>
                  </div>
                  <p>1063</p>
                </div>
                <div className="progress-section">
                  <h5>3 star</h5>
                  <div className="progress-bg">
                    <div
                      className="progress-bar"
                      style={{ width: "18%", background: "rgb(247 184 75)" }}
                    ></div>
                  </div>
                  <p>2758</p>
                </div>
                <div className="progress-section">
                  <h5>2 star</h5>
                  <div className="progress-bg">
                    <div
                      className="progress-bar"
                      style={{ width: "5%", background: "rgb(10 179 156)" }}
                    ></div>
                  </div>
                  <p>2758</p>
                </div>
                <div className="progress-section">
                  <h5>1 star</h5>
                  <div className="progress-bg">
                    <div
                      className="progress-bar"
                      style={{ width: "8%", background: "rgb(240 101 72)" }}
                    ></div>
                  </div>
                  <p>2758</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
