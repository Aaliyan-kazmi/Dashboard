import React, { useEffect, useState } from "react";
import { CiCirclePlus } from "react-icons/ci";
import { BiPlusCircle } from "react-icons/bi";
import { RiPulseLine } from "react-icons/ri";
import { GoArrowUpRight } from "react-icons/go";
import {
  MdCurrencyExchange,
  MdArrowRightAlt,
  MdOutlineKeyboardArrowDown,
} from "react-icons/md";

// count up
import CountUp from "react-countup";

// img
import selling_1 from "../../assets/selling_products/img-1.png";
import { RiBarChartFill } from "react-icons/ri";
import company_img_1 from "../../assets/company-img/img-1.png";
import PieChart from "./Apexchart/PieChart";
import { Recent_Activity } from "./Notifacation/Notifacation_header";
import { useMainHooks } from "../../hooks/ContextApi/ContextApi";
import WavesChart from "./Apexchart/WavesChart";
import Worldmap from "./Apexchart/WorldMAp/Worldmap";
import GoToTop from "./GotoTOp";

export default function PageContent() {
  const {
    RecentActivityShow,
    setRecentActivityShow,
    NightMood,
    HorizontalWork,
  } = useMainHooks();
  return (
    <div
      className={`PageContent ${
        HorizontalWork ? "" : "PageContent_horizontal"
      }`}
    >
      <div className="Good-morning flex">
        <div className="happening-store">
          <h3>Good Morning, Anna!</h3>
          <p className="text-muted">
            Here's what's happening with your store today.
          </p>
        </div>
        <div className="calendar-product">
          <div className="input-group"></div>
          <button
            className={`Add-Product-Success ${
              NightMood ? "" : "dark-product-Success-btn"
            }`}
          >
            <BiPlusCircle size={15} /> Add Product
          </button>
          <button
            className={`riPulse-btn ${NightMood ? "" : "btn-soft-info-dark"}`}
            onClick={() => setRecentActivityShow(!RecentActivityShow)}
          >
            <RiPulseLine size={15} />
          </button>
        </div>
      </div>
      <div className="row-Earning">
        <div className={`col-earning ${NightMood ? "" : "menu-bg-dark "}`}>
          <div className="card-body">
            <div className="Total-Earnings flex">
              <p> Total Earnings</p>
              <div className="plus_profit Profit-up">
                <GoArrowUpRight className="Profit-up" />
                <p>+16.24%</p>
              </div>
            </div>
            <h4 className="counter-value">
              $<CountUp start={0} end={559} />
              .25k
            </h4>

            <div className="Net-earning">
              <p>View net earnings</p>
              <div className="avatar-Dollor">
                <MdCurrencyExchange size={20} />
              </div>
            </div>
          </div>
        </div>

        <div className={`col-earning ${NightMood ? "" : "menu-bg-dark "}`}>
          <div className="card-body">
            <div className="Total-Earnings flex">
              <p> Orders</p>
              <div className="plus_profit Profit-Down">
                <GoArrowUpRight className="downArrow Profit-Down" />
                <p>+16.24%</p>
              </div>
            </div>
            <h4 className="counter-value">
              <CountUp start={0} end={36} />
              ,894
            </h4>
            <div className="Net-earning">
              <p>View all orders</p>
              <div className="avatar-Dollor">
                <MdCurrencyExchange size={20} />
              </div>
            </div>
          </div>
        </div>

        <div className={`col-earning ${NightMood ? "" : "menu-bg-dark "}`}>
          <div className="card-body">
            <div className="Total-Earnings flex">
              <p> Customers</p>
              <div className="plus_profit Profit-up">
                <GoArrowUpRight className="Profit-up" />
                <p>+28.08%</p>
              </div>
            </div>
            <h4 className="counter-value">
              <CountUp start={0} end={183} />
              .35M
            </h4>
            <div className="Net-earning">
              <p>See details</p>
              <div className="avatar-Dollor">
                <MdCurrencyExchange size={20} />
              </div>
            </div>
          </div>
        </div>

        <div className={`col-earning ${NightMood ? "" : "menu-bg-dark "}`}>
          <div className="card-body">
            <div className="Total-Earnings flex">
              <p> My Balance</p>
              <div className="plus_profit">
                {/* <GoArrowUpRight /> */}
                <p>+0.00%</p>
              </div>
            </div>
            <h4 className="counter-value">
              $<CountUp start={0} end={165} />
              .89k
            </h4>
            <div className="Net-earning">
              <p>Withdraw money</p>
              <div className="avatar-Dollor">
                <MdCurrencyExchange size={20} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-Revenue">
        <div className="row">
          <div className={`col-revenue-lg ${NightMood ? "" : "menu-bg-dark"}`}>
            <div className="card-revenue text-muted !border-0 ">
              <div className="card-header !border-0">
                <h4>Revenue</h4>
                <div className="year_buttons">
                  <button>All</button>
                  <button>1M</button>
                  <button>6M</button>
                  <button>1Y</button>
                </div>
              </div>
            </div>

            <div className="row !mt-[-!4px] !gap-[0px]">
              <div
                className={`border-dashed ${
                  NightMood ? "" : "dark-revenue-orders"
                }`}
              >
                <h5>
                  <span>7,585</span>
                </h5>
                <p>Orders</p>
              </div>
              <div
                className={`border-dashed ${
                  NightMood ? "" : "dark-revenue-orders"
                }`}
              >
                <h5>
                  <span>$22.89k</span>
                </h5>
                <p>Earnings</p>
              </div>
              <div
                className={`border-dashed ${
                  NightMood ? "" : "dark-revenue-orders"
                }`}
              >
                <h5>
                  <span>367 </span>
                </h5>
                <p>Refunds</p>
              </div>
              <div
                className={`border-dashed ${
                  NightMood ? "" : "dark-revenue-orders"
                }`}
              >
                <h5>
                  <span className="Profit-up">18.92%</span>
                </h5>
                <p>Conversation Ratio</p>
              </div>
            </div>

            <div className="Card_body">
              <div className="WavesChart_section">
                <WavesChart />
              </div>
            </div>
          </div>

          <div className={`col-revenue-sm ${NightMood ? "" : "menu-bg-dark "}`}>
            <div className="card-header text-muted">
              <h4>Sales by Locations</h4>
              <div className="year_buttons sales-Locations">
                <button>Export Report</button>
              </div>
            </div>
            <div className="card-body-map">
              <div className="World_map">
                <Worldmap />
              </div>
            </div>
            <div className="progress-country">
              <div className="progress-bar-body">
                <div className="progress-percentage">
                  <p>Canada</p>
                  <span>75%</span>
                </div>
                <div style={{ padding: "4px" }}>
                  <div className="progress">
                    <div className="progress-bar-striped w-[75%] "></div>
                  </div>
                </div>
              </div>

              <div className="progress-bar-body">
                <div className="progress-percentage">
                  <p>Greenland </p>
                  <span>45%</span>
                </div>
                <div style={{ padding: "4px" }}>
                  <div className="progress">
                    <div className="progress-bar-striped w-[45%] "></div>
                  </div>
                </div>
              </div>

              <div className="progress-bar-body">
                <div className="progress-percentage">
                  <p>Russia</p>
                  <span>82%</span>
                </div>
                <div style={{ padding: "4px" }}>
                  <div className="progress">
                    <div className="progress-bar-striped w-[82%] "></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className={`col-Top-Sellers ${NightMood ? "" : "menu-bg-dark"}`}>
          <div className="card-header">
            <h4 className="Card_title">Best Selling Products</h4>
            <div className="card_Btn card-header-dropdown">
              <h5>SORT By:</h5>
              <p className="Today-date text-muted">
                Today <MdOutlineKeyboardArrowDown />
              </p>
            </div>
          </div>

          <div className="impotrant-Work">
            <table className="w-[100%]">
              <tbody>
                <tr className="Table-product-selling-row">
                  <td>
                    <div className="avatar-sm">
                      <img src={selling_1} alt="" className="selling-image" />
                    </div>
                  </td>
                  <td className="brand-T-shirt">
                    <h5>Branded T-Shirts</h5>
                    <span className="text-muted">24 Apr 2021</span>
                  </td>
                  <td className="brand-T-shirt">
                    <h5>$29.00</h5>
                    <span className="text-muted">Price</span>
                  </td>
                  <td className="brand-T-shirt">
                    <h5>62</h5>
                    <span className="text-muted">Orders</span>
                  </td>

                  <td className="brand-T-shirt">
                    <h5> 510</h5>
                    <span className="text-muted">Stock</span>
                  </td>
                  <td className="brand-T-shirt">
                    <h5>$1,798</h5>
                    <span className="text-muted">Amount</span>
                  </td>
                </tr>
                <tr className="Table-product-selling-row">
                  <td>
                    <div className="avatar-sm">
                      <img src={selling_1} alt="" className="selling-image" />
                    </div>
                  </td>
                  <td className="brand-T-shirt">
                    <h5>Branded T-Shirts</h5>
                    <span className="text-muted">24 Apr 2021</span>
                  </td>
                  <td className="brand-T-shirt">
                    <h5>$29.00</h5>
                    <span className="text-muted">Price</span>
                  </td>
                  <td className="brand-T-shirt">
                    <h5>62</h5>
                    <span className="text-muted">Orders</span>
                  </td>

                  <td className="brand-T-shirt">
                    <h5> 510</h5>
                    <span className="text-muted">Stock</span>
                  </td>
                  <td className="brand-T-shirt">
                    <h5>$1,798</h5>
                    <span className="text-muted">Amount</span>
                  </td>
                </tr>
                <tr className="Table-product-selling-row">
                  <td>
                    <div className="avatar-sm">
                      <img src={selling_1} alt="" className="selling-image" />
                    </div>
                  </td>
                  <td className="brand-T-shirt">
                    <h5>Branded T-Shirts</h5>
                    <span className="text-muted">24 Apr 2021</span>
                  </td>
                  <td className="brand-T-shirt">
                    <h5>$29.00</h5>
                    <span className="text-muted">Price</span>
                  </td>
                  <td className="brand-T-shirt">
                    <h5>62</h5>
                    <span className="text-muted">Orders</span>
                  </td>

                  <td className="brand-T-shirt">
                    <h5> 510</h5>
                    <span className="text-muted">Stock</span>
                  </td>
                  <td className="brand-T-shirt">
                    <h5>$1,798</h5>
                    <span className="text-muted">Amount</span>
                  </td>
                </tr>
                <tr className="Table-product-selling-row">
                  <td>
                    <div className="avatar-sm">
                      <img src={selling_1} alt="" className="selling-image" />
                    </div>
                  </td>
                  <td className="brand-T-shirt">
                    <h5>Branded T-Shirts</h5>
                    <span className="text-muted">24 Apr 2021</span>
                  </td>
                  <td className="brand-T-shirt">
                    <h5>$29.00</h5>
                    <span className="text-muted">Price</span>
                  </td>
                  <td className="brand-T-shirt">
                    <h5>62</h5>
                    <span className="text-muted">Orders</span>
                  </td>

                  <td className="brand-T-shirt">
                    <h5> 510</h5>
                    <span className="text-muted">Stock</span>
                  </td>
                  <td className="brand-T-shirt">
                    <h5>$1,798</h5>
                    <span className="text-muted">Amount</span>
                  </td>
                </tr>
                <tr className="Table-product-selling-row">
                  <td>
                    <div className="avatar-sm">
                      <img src={selling_1} alt="" className="selling-image" />
                    </div>
                  </td>
                  <td className="brand-T-shirt">
                    <h5>Branded T-Shirts</h5>
                    <span className="text-muted">24 Apr 2021</span>
                  </td>
                  <td className="brand-T-shirt">
                    <h5>$29.00</h5>
                    <span className="text-muted">Price</span>
                  </td>
                  <td className="brand-T-shirt">
                    <h5>62</h5>
                    <span className="text-muted">Orders</span>
                  </td>

                  <td className="brand-T-shirt">
                    <h5> 510</h5>
                    <span className="text-muted">Stock</span>
                  </td>
                  <td className="brand-T-shirt">
                    <h5>$1,798</h5>
                    <span className="text-muted">Amount</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="Showing-result">
            <p>
              Showing <span>5</span> of <span>25</span> Results
            </p>
            <ul className="pagination-separated">
              <li className="page-item">
                <MdArrowRightAlt size={16} />
              </li>
              <li className="page-item">1</li>
              <li className="page-item page-item-active">2</li>
              <li className="page-item">3</li>
              <li className="page-item">
                <MdArrowRightAlt />
              </li>
            </ul>
          </div>
        </div>

        <div
          className={`col-Top-Sellers Technologies-Sellers ${
            NightMood ? "" : "menu-bg-dark"
          }`}
        >
          <div className="card-header">
            <h4 className="Card_title">Top Sellers</h4>
            <div className="card_Btn card-header-dropdown">
              {/* <h5>SORT By:</h5> */}
              <p className="Today-date text-muted">
                Report <MdOutlineKeyboardArrowDown />
              </p>
            </div>
          </div>
          <div className="Top-Company-selling">
            <table className="w-[100%]">
              <tbody>
                <tr className="company-Row">
                  <td>
                    <div className="Company-logo">
                      <img src={company_img_1} alt="" />
                    </div>
                  </td>
                  <td>
                    <div className="company-title">
                      <h5>Test Factory</h5>
                      <span className="text-muted">Oliver Tyler</span>
                    </div>
                  </td>
                  <td>
                    <div className="company-Work">
                      <p className="text-muted">Bags and Wallets</p>
                    </div>
                  </td>
                  <td>
                    <div>
                      <h5>8457</h5>
                      <p className="text-muted">Stock</p>
                    </div>
                  </td>
                  <td>
                    <div>
                      <p className="text-muted">$541200</p>
                    </div>
                  </td>
                  <td>
                    <div className="Company_rating">
                      <h5>32%</h5>
                      <RiBarChartFill className="RiBarChartFill" />
                    </div>
                  </td>
                </tr>
                <tr className="company-Row">
                  <td>
                    <div className="Company-logo">
                      <img src={company_img_1} alt="" />
                    </div>
                  </td>
                  <td>
                    <div className="company-title">
                      <h5>Test Factory</h5>
                      <span className="text-muted">Oliver Tyler</span>
                    </div>
                  </td>
                  <td>
                    <div className="company-Work">
                      <p className="text-muted">Bags and Wallets</p>
                    </div>
                  </td>
                  <td>
                    <div>
                      <h5>8457</h5>
                      <p className="text-muted">Stock</p>
                    </div>
                  </td>
                  <td>
                    <div>
                      <p className="text-muted">$541200</p>
                    </div>
                  </td>
                  <td>
                    <div className="Company_rating">
                      <h5>32%</h5>
                      <RiBarChartFill className="RiBarChartFill" />
                    </div>
                  </td>
                </tr>
                <tr className="company-Row">
                  <td>
                    <div className="Company-logo">
                      <img src={company_img_1} alt="" />
                    </div>
                  </td>
                  <td>
                    <div className="company-title">
                      <h5>Test Factory</h5>
                      <span className="text-muted">Oliver Tyler</span>
                    </div>
                  </td>
                  <td>
                    <div className="company-Work">
                      <p className="text-muted">Bags and Wallets</p>
                    </div>
                  </td>
                  <td>
                    <div>
                      <h5>8457</h5>
                      <p className="text-muted">Stock</p>
                    </div>
                  </td>
                  <td>
                    <div>
                      <p className="text-muted">$541200</p>
                    </div>
                  </td>
                  <td>
                    <div className="Company_rating">
                      <h5>32%</h5>
                      <RiBarChartFill className="RiBarChartFill" />
                    </div>
                  </td>
                </tr>
                <tr className="company-Row">
                  <td>
                    <div className="Company-logo">
                      <img src={company_img_1} alt="" />
                    </div>
                  </td>
                  <td>
                    <div className="company-title">
                      <h5>Test Factory</h5>
                      <span className="text-muted">Oliver Tyler</span>
                    </div>
                  </td>
                  <td>
                    <div className="company-Work">
                      <p className="text-muted">Bags and Wallets</p>
                    </div>
                  </td>
                  <td>
                    <div>
                      <h5>8457</h5>
                      <p className="text-muted">Stock</p>
                    </div>
                  </td>
                  <td>
                    <div>
                      <p className="text-muted">$541200</p>
                    </div>
                  </td>
                  <td>
                    <div className="Company_rating">
                      <h5>32%</h5>
                      <RiBarChartFill className="RiBarChartFill" />
                    </div>
                  </td>
                </tr>
                <tr className="company-Row">
                  <td>
                    <div className="Company-logo">
                      <img src={company_img_1} alt="" />
                    </div>
                  </td>
                  <td>
                    <div className="company-title">
                      <h5>Test Factory</h5>
                      <span className="text-muted">Oliver Tyler</span>
                    </div>
                  </td>
                  <td>
                    <div className="company-Work">
                      <p className="text-muted">Bags and Wallets</p>
                    </div>
                  </td>
                  <td>
                    <div>
                      <h5>8457</h5>
                      <p className="text-muted">Stock</p>
                    </div>
                  </td>
                  <td>
                    <div>
                      <p className="text-muted">$541200</p>
                    </div>
                  </td>
                  <td>
                    <div className="Company_rating">
                      <h5>32%</h5>
                      <RiBarChartFill className="RiBarChartFill" />
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="Showing-result">
            <p>
              Showing <span>5</span> of <span>25</span> Results
            </p>
            <ul className="pagination-separated">
              <li className="page-item">
                <MdArrowRightAlt size={16} />
              </li>
              <li className="page-item">1</li>
              <li className="page-item page-item-active">2</li>
              <li className="page-item">3</li>
              <li className="page-item">
                <MdArrowRightAlt />
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div
        className="row justify-between"
        style={{ alignItems: "start", marginTop: "10px" }}
      >
        <div className={`Col-Visits-Source ${NightMood ? "" : "menu-bg-dark"}`}>
          <div className="card-header">
            <h4 className="Card_title">Recent Orders</h4>
            <div className="card_Btn card-header-dropdown Recent-Orders">
              <p className="Today-date text-muted">
                Report <MdOutlineKeyboardArrowDown />
              </p>
            </div>
          </div>

          <div className="card-body-chart">
            <div className="store-visits-source">
              <PieChart />
            </div>
          </div>
        </div>
        {/* seyd */}
        <div className={`Col-Source-table ${NightMood ? "" : "menu-bg-dark"}`}>
          <div className="Table-wrap">
            <div className="card-header">
              <h4 className="Card_title">Recent Orders</h4>
              <div className="card_Btn card-header-dropdown Recent-Orders">
                <p className="Today-date text-muted">
                  Report <MdOutlineKeyboardArrowDown />
                </p>
              </div>
            </div>
            <div className="Set_hight-recent_Order">
              <table className="Table-container">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Product</th>
                    <th>Amount</th>
                    <th>Vendor</th>
                    <th>Status</th>
                    <th>Rating</th>
                  </tr>
                </thead>

                <tbody>
                  <tr className="table-row-set">
                    <td className="customerID">#VZ2112</td>
                    <td>
                      <div className="customer">
                        <img
                          src="https://i.pravatar.cc/36?img=1"
                          alt="customer"
                        />
                        Alex Smith
                      </div>
                    </td>
                    <td>Clothes</td>
                    <td className="amount">$109.00</td>
                    <td>Zoetic Fashion</td>
                    <td>
                      <span className="status paid">Paid</span>
                    </td>
                    <td>5.0</td>
                  </tr>
                  <tr className="table-row-set">
                    <td className="customerID">#VZ2112</td>
                    <td>
                      <div className="customer">
                        <img
                          src="https://i.pravatar.cc/36?img=1"
                          alt="customer"
                        />
                        Alex Smith
                      </div>
                    </td>
                    <td>Clothes</td>
                    <td className="amount">$109.00</td>
                    <td>Zoetic Fashion</td>
                    <td>
                      <span className="status paid">Paid</span>
                    </td>
                    <td>5.0</td>
                  </tr>
                  <tr className="table-row-set">
                    <td className="customerID">#VZ2112</td>
                    <td>
                      <div className="customer">
                        <img
                          src="https://i.pravatar.cc/36?img=1"
                          alt="customer"
                        />
                        Alex Smith
                      </div>
                    </td>
                    <td>Clothes</td>
                    <td className="amount">$109.00</td>
                    <td>Zoetic Fashion</td>
                    <td>
                      <span className="status paid">Paid</span>
                    </td>
                    <td>5.0</td>
                  </tr>
                  <tr className="table-row-set">
                    <td className="customerID">#VZ2112</td>
                    <td>
                      <div className="customer">
                        <img
                          src="https://i.pravatar.cc/36?img=1"
                          alt="customer"
                        />
                        Alex Smith
                      </div>
                    </td>
                    <td>Clothes</td>
                    <td className="amount">$109.00</td>
                    <td>Zoetic Fashion</td>
                    <td>
                      <span className="status paid">Paid</span>
                    </td>
                    <td>5.0</td>
                  </tr>
                  <tr className="table-row-set">
                    <td className="customerID">#VZ2112</td>
                    <td>
                      <div className="customer">
                        <img
                          src="https://i.pravatar.cc/36?img=1"
                          alt="customer"
                        />
                        Alex Smith
                      </div>
                    </td>
                    <td>Clothes</td>
                    <td className="amount">$109.00</td>
                    <td>Zoetic Fashion</td>
                    <td>
                      <span className="status paid">Paid</span>
                    </td>
                    <td>5.0</td>
                  </tr>
                  <tr className="table-row-set">
                    <td className="customerID">#VZ2112</td>
                    <td>
                      <div className="customer">
                        <img
                          src="https://i.pravatar.cc/36?img=1"
                          alt="customer"
                        />
                        Alex Smith
                      </div>
                    </td>
                    <td>Clothes</td>
                    <td className="amount">$109.00</td>
                    <td>Zoetic Fashion</td>
                    <td>
                      <span className="status paid">Paid</span>
                    </td>
                    <td>5.0</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <Recent_Activity />
      <GoToTop />
    </div>
  );
}
