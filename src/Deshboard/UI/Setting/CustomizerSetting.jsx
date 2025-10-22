import { React, useState, useEffect } from "react";
import "./CustomizerSetting.css";

import { LiaTimesSolid } from "react-icons/lia";
import { useMainHooks } from "../../../hooks/ContextApi/ContextApi";

export default function CustomizerSetting() {
  const { NightMood, setNightMood } = useMainHooks();
  const {
    CustomizerTheme,
    setCustomizerTheme,
    HorizontalWork,
    setHorizontalWork,
    TopbarColor,
    setTopbarColor,
    ResizeSidebar,
    setResizeSidebar,
    PreloaderEnable,
    setPreloaderEnable,
    setColor_Sidebar,
    Color_Sidebar,
    Gradient_Color,
    setGradient_Color,
  } = useMainHooks();
  return (
    <div>
      <div
        className={`Overlay ${CustomizerTheme ? "" : "Overlay_active"}`}
        onClick={() => setCustomizerTheme(!CustomizerTheme)}
      ></div>

      <div
        className={`CustomizerSetting ${
          CustomizerTheme ? "" : "CustomizerSetting_active"
        } ${NightMood ? "" : "menu-bg-dark"}`}
      >
        <div className="Customizer_Header">
          <span>Theme Customizer</span>
          <LiaTimesSolid
            size={21}
            style={{ color: "#ccc", cursor: "pointer" }}
            onClick={() => setCustomizerTheme(!CustomizerTheme)}
          />
        </div>
        <div className="Layout_Customize">
          <div className="layout_heading">
            <h4>layout</h4>
            <p className="text-muted">Choose your layout</p>
            <div className="main_layuot">
              <div className="row layout_Row">
                {/* HorizontalWork */}
                <div
                  className="col-4"
                  onClick={() => setHorizontalWork("vertical001")}
                >
                  <div className="set-radio-btn">
                    <input
                      id="customizer-layout01"
                      type="radio"
                      className="form-check-input custom-radio"
                      name="data-layout"
                      checked={HorizontalWork === "vertical001"}
                      onChange={() => setHorizontalWork("vertical001")}
                    />
                    <label className="vertical_lable">
                      <div className="vertical_layout">
                        <div className="layoutLeftside">
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                        </div>
                        <div className="layoutRightSide">
                          <span className="lay_head_footer"></span>
                          <span className="lay_head_footer"></span>
                        </div>
                      </div>
                    </label>
                  </div>
                  <h3 className="vertical-Area">Vertical</h3>
                </div>
                <div
                  className="col-4"
                  onClick={() => setHorizontalWork(!HorizontalWork)}
                  // onClick={() => setHorizontalWork("vertical002")}
                >
                  <div className="set-radio-btn">
                    <input
                      id="customizer-layout01"
                      type="radio"
                      className="form-check-input custom-radio"
                      name="data-layout"
                      checked={HorizontalWork === "vertical002"}
                      onChange={() => setHorizontalWork("vertical002")}
                    />
                    <label className="vertical_lable">
                      <div className="vertical_layout">
                        <div className="layoutLeftside">
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                        </div>
                        <div className="layoutRightSide">
                          <span className="lay_head_footer"></span>
                          <span className="lay_head_footer"></span>
                        </div>
                      </div>
                    </label>
                  </div>
                  <h3 className="vertical-Area">Horizontal</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* color theme Dark and light   */}
        <div className="Layout_Customize">
          <div className="layout_heading">
            <h4>Color Scheme</h4>
            <p className="text-muted">Choose Light or Dark Scheme</p>
            <div className="main_layuot">
              <div className="row layout_Row">
                <div className="col-4">
                  <div className="set-radio-btn">
                    <input
                      id="customizer-layout01"
                      type="radio"
                      className="form-check-input"
                      name="Light-and-dark"
                      checked={NightMood}
                      onChange={() => setNightMood(true)}
                    />
                    <label className="vertical_lable">
                      <div className="vertical_layout">
                        <div className="layoutLeftside">
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                        </div>
                        <div className="layoutRightSide">
                          <span className="lay_head_footer"></span>
                          <span className="lay_head_footer"></span>
                        </div>
                      </div>
                    </label>
                  </div>
                  <h3 className="vertical-Area">light</h3>
                </div>
                <div className="col-4">
                  <div className="set-radio-btn">
                    <input
                      id="customizer-layout01"
                      type="radio"
                      className="form-check-input"
                      name="Light-and-dark"
                      checked={!NightMood}
                      onChange={() => setNightMood(false)}
                    />
                    <label className="vertical_lable dark_them-set">
                      <div className="vertical_layout">
                        <div className="layoutLeftside">
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                        </div>
                        <div className="layoutRightSide">
                          <span className="lay_head_footer"></span>
                          <span className="lay_head_footer"></span>
                        </div>
                      </div>
                    </label>
                  </div>
                  <h3 className="vertical-Area">Dark</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="Layout_Customize">
          <div className="layout_heading">
            <h4>Layout Width</h4>
            <p className="text-muted">Choose Fluid or Boxed layout.</p>
            <div className="main_layuot">
              <div className="row layout_Row">
                <div className="col-4">
                  <div className="set-radio-btn">
                    <input
                      id="customizer-layout01"
                      type="radio"
                      className="form-check-input"
                      name="data-layout"
                    />
                    <label className="vertical_lable">
                      <div className="vertical_layout">
                        <div className="layoutLeftside">
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                        </div>
                        <div className="layoutRightSide">
                          <span className="lay_head_footer"></span>
                          <span className="lay_head_footer"></span>
                        </div>
                      </div>
                    </label>
                  </div>
                  <h3 className="vertical-Area">Fluid</h3>
                </div>
                <div className="col-4">
                  <div className="set-radio-btn">
                    <input
                      id="customizer-layout01"
                      type="radio"
                      className="form-check-input"
                      name="data-layout"
                    />
                    <label className="vertical_lable">
                      <div className="vertical_layout">
                        <div className="layoutLeftside">
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                        </div>
                        <div className="layoutRightSide">
                          <span className="lay_head_footer"></span>
                          <span className="lay_head_footer"></span>
                        </div>
                      </div>
                    </label>
                  </div>
                  <h3 className="vertical-Area">Boxed</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Topbar Color */}
        <div className="Layout_Customize">
          <div className="layout_heading">
            <h4>Topbar Color</h4>
            <p className="text-muted">Choose Light or Dark Topbar Color.</p>
            <div className="main_layuot">
              <div className="row layout_Row">
                <div className="col-4">
                  <div className="set-radio-btn">
                    <input
                      id="customizer-layout01"
                      type="radio"
                      className="form-check-input"
                      name="TopBar_dark-color"
                      checked={TopbarColor}
                      onClick={() => setTopbarColor(true)}
                    />
                    <label className="vertical_lable">
                      <div className="vertical_layout">
                        <div className="layoutLeftside">
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                        </div>
                        <div className="layoutRightSide">
                          <span className="lay_head_footer"></span>
                          <span className="lay_head_footer"></span>
                        </div>
                      </div>
                    </label>
                  </div>
                  <h3 className="vertical-Area">light</h3>
                </div>
                <div className="col-4">
                  <div className="set-radio-btn">
                    <input
                      id="customizer-layout01"
                      type="radio"
                      className="form-check-input"
                      name="TopBar_dark-color"
                      checked={!TopbarColor}
                      onClick={() => setTopbarColor(false)}
                    />
                    <label className="vertical_lable">
                      <div className="vertical_layout">
                        <div className="layoutLeftside">
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                        </div>
                        <div className="layoutRightSide">
                          <span className="lay_head_footer topBar_dark"></span>
                          <span className="lay_head_footer"></span>
                        </div>
                      </div>
                    </label>
                  </div>
                  <h3 className="vertical-Area">Dark</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* sidebar color */}

        <div className="Layout_Customize">
          <div className="layout_heading">
            <h4>Sidebar Size</h4>
            <p className="text-muted">Choose a size of Sidebar.</p>
            <div className="main_layuot">
              <div className="row layout_Row">
                <div className="col-4">
                  <div className="set-radio-btn">
                    <input
                      id="customizer-layout01"
                      type="radio"
                      className="form-check-input"
                      name="data-layout"
                    />
                    <label className="vertical_lable">
                      <div className="vertical_layout">
                        <div className="layoutLeftside">
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                        </div>
                        <div className="layoutRightSide">
                          <span className="lay_head_footer"></span>
                          <span className="lay_head_footer"></span>
                        </div>
                      </div>
                    </label>
                  </div>
                  <h3 className="vertical-Area">Default</h3>
                </div>
                <div className="col-4">
                  <div className="set-radio-btn">
                    <input
                      id="customizer-layout01"
                      type="radio"
                      className="form-check-input"
                      name="data-layout"
                    />
                    <label className="vertical_lable">
                      <div className="vertical_layout">
                        <div className="layoutLeftside">
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                        </div>
                        <div className="layoutRightSide">
                          <span className="lay_head_footer"></span>
                          <span className="lay_head_footer"></span>
                        </div>
                      </div>
                    </label>
                  </div>
                  <h3 className="vertical-Area">Compact</h3>
                </div>
                <div className="col-4">
                  <div className="set-radio-btn">
                    <input
                      id="customizer-layout01"
                      type="radio"
                      className="form-check-input"
                      name="data-layout"
                    />
                    <label className="vertical_lable">
                      <div className="vertical_layout">
                        <div className="layoutLeftside">
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                        </div>
                        <div className="layoutRightSide">
                          <span className="lay_head_footer"></span>
                          <span className="lay_head_footer"></span>
                        </div>
                      </div>
                    </label>
                  </div>
                  <h3 className="vertical-Area">Small (Icon View)</h3>
                </div>
                <div className="col-4">
                  <div className="set-radio-btn">
                    <input
                      id="customizer-layout01"
                      type="radio"
                      className="form-check-input"
                      name="data-layout"
                    />
                    <label className="vertical_lable">
                      <div className="vertical_layout">
                        <div className="layoutLeftside">
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                        </div>
                        <div className="layoutRightSide">
                          <span className="lay_head_footer"></span>
                          <span className="lay_head_footer"></span>
                        </div>
                      </div>
                    </label>
                  </div>
                  <h3 className="vertical-Area">Small Hover View</h3>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="Layout_Customize">
          <div className="layout_heading">
            <h4>Sidebar View</h4>
            <p className="text-muted">
              Choose Default or Detached Sidebar view.
            </p>
            <div className="main_layuot">
              <div className="row layout_Row">
                <div className="col-4">
                  <div className="set-radio-btn">
                    <input
                      id="customizer-layout01"
                      type="radio"
                      className="form-check-input"
                      name="data-layout"
                    />
                    <label className="vertical_lable">
                      <div className="vertical_layout">
                        <div className="layoutLeftside">
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                        </div>
                        <div className="layoutRightSide">
                          <span className="lay_head_footer"></span>
                          <span className="lay_head_footer"></span>
                        </div>
                      </div>
                    </label>
                  </div>
                  <h3 className="vertical-Area">Default </h3>
                </div>
                <div className="col-4">
                  <div className="set-radio-btn">
                    <input
                      id="customizer-layout01"
                      type="radio"
                      className="form-check-input"
                      name="data-layout"
                    />
                    <label className="vertical_lable">
                      <div className="vertical_layout">
                        <div className="layoutLeftside">
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                        </div>
                        <div className="layoutRightSide">
                          <span className="lay_head_footer"></span>
                          <span className="lay_head_footer"></span>
                        </div>
                      </div>
                    </label>
                  </div>
                  <h3 className="vertical-Area">Detached</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="Layout_Customize">
          <div className="layout_heading">
            <h4>Sidebar Color</h4>
            <p className="text-muted">Choose a color of Sidebar..</p>
            <div className="main_layuot">
              <div className="row layout_Row">
                <div
                  className="col-4"
                  onClick={() => setColor_Sidebar("color_1")}
                >
                  <div className="set-radio-btn">
                    <input
                      id="customizer-layout01"
                      type="radio"
                      className="form-check-input"
                      name="Color_Sidebar"
                      checked={Color_Sidebar === "color_1"}
                      onChange={() => setColor_Sidebar("color_1")}
                    />
                    <label className="vertical_lable">
                      <div className="vertical_layout">
                        <div className="layoutLeftside">
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                        </div>
                        <div className="layoutRightSide">
                          <span className="lay_head_footer"></span>
                          <span className="lay_head_footer"></span>
                        </div>
                      </div>
                    </label>
                  </div>
                  <h3 className="vertical-Area">Light </h3>
                </div>
                <div
                  className="col-4"
                  onClick={() => setColor_Sidebar("color_2")}
                >
                  <div className="set-radio-btn">
                    <input
                      id="customizer-layout02"
                      type="radio"
                      className="form-check-input"
                      name="Color_Sidebar"
                      checked={Color_Sidebar === "color_2"}
                      onChange={() => setColor_Sidebar("color_2")}
                    />
                    <label className="vertical_lable">
                      <div className="vertical_layout">
                        <div className="layoutLeftside">
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                        </div>
                        <div className="layoutRightSide">
                          <span className="lay_head_footer"></span>
                          <span className="lay_head_footer"></span>
                        </div>
                      </div>
                    </label>
                  </div>
                  <h3 className="vertical-Area">Dark</h3>
                </div>
                <div
                  className="col-4"
                  onClick={() => setColor_Sidebar("color_3")}
                >
                  <div className="set-radio-btn">
                    <input
                      id="customizer-layout03"
                      type="radio"
                      className="form-check-input"
                      name="Color_Sidebar"
                      checked={Color_Sidebar === "color_3"}
                      onChange={() => setColor_Sidebar("color_3")}
                    />
                    <label className="vertical_lable">
                      <div className="vertical_layout">
                        <div className="layoutLeftside">
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                        </div>
                        <div className="layoutRightSide">
                          <span className="lay_head_footer"></span>
                          <span className="lay_head_footer"></span>
                        </div>
                      </div>
                    </label>
                  </div>
                  <h3 className="vertical-Area">Gradient</h3>
                </div>
              </div>
              <div
                className={`siderbar_Gradient ${
                  Color_Sidebar === "color_3"
                    ? "siderbar_Gradient_active  "
                    : ""
                }`}
              >
                <div
                  className="child_Gradient Gradient_1"
                  onClick={() => setGradient_Color("Gradient_001")}
                >
                  <input
                    type="radio"
                    className="custom-radio"
                    name="example"
                    checked={Gradient_Color === "Gradient_001"}
                  />
                </div>
                <div
                  className="child_Gradient Gradient_2 "
                  onClick={() => setGradient_Color("Gradient_002")}
                >
                  <input
                    type="radio"
                    className="custom-radio"
                    name="example"
                    checked={Gradient_Color === "Gradient_002"}
                  />
                </div>
                <div
                  className="child_Gradient Gradient_3 "
                  onClick={() => setGradient_Color("Gradient_003")}
                >
                  <input
                    type="radio"
                    className="custom-radio"
                    name="example"
                    checked={Gradient_Color === "Gradient_003"}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Preloader */}
        <div className="Layout_Customize">
          <div className="layout_heading">
            <h4>Preloader</h4>
            <p className="text-muted">Choose a preloader.</p>
            <div className="main_layuot">
              <div className="row layout_Row">
                <div className="col-4">
                  <div className="set-radio-btn">
                    <input
                      id="customizer-layout01"
                      type="radio"
                      className="form-check-input"
                      name="PreloaderEnable"
                      checked={!PreloaderEnable}
                      onChange={() => setPreloaderEnable(false)}
                    />
                    <label className="vertical_lable">
                      <div className="vertical_layout">
                        <div className="layoutLeftside">
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                        </div>
                        <div className="layoutRightSide">
                          <span className="lay_head_footer"></span>
                          <span className="lay_head_footer"></span>
                        </div>
                      </div>
                    </label>
                  </div>
                  <h3 className="vertical-Area">Enable</h3>
                </div>
                <div className="col-4">
                  <div className="set-radio-btn">
                    <input
                      id="customizer-layout01"
                      type="radio"
                      className="form-check-input"
                      name="PreloaderEnable"
                      checked={PreloaderEnable}
                      onChange={() => setPreloaderEnable(true)}
                    />
                    <label className="vertical_lable">
                      <div className="vertical_layout">
                        <div className="layoutLeftside">
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                          <div className="layout_Logo_Side"></div>
                        </div>
                        <div className="layoutRightSide">
                          <span className="lay_head_footer"></span>
                          <span className="lay_head_footer"></span>
                        </div>
                      </div>
                    </label>
                  </div>
                  <h3 className="vertical-Area">Disable</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* <div
        className={`Preloader_work ${
          PreloaderEnable ? "" : "Preloader_work_enable"
        }`}
      > */}
      <div className="Preloader_work">
        <div className="loader">
          <div className="status_loader"></div>
        </div>
      </div>
    </div>
  );
}
