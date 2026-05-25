"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { RiAccountCircleLine } from "react-icons/ri";
import {
  FaHome,
  FaChartLine,
  FaUsers,
  FaCog,
  FaBell,
  FaEnvelope,
  FaCalendarAlt,
  FaFileAlt,
  FaSignOutAlt,
  FaUser,
  FaSearch,
  FaMoon,
  FaSun,
  FaBox,
  FaShoppingCart,
  FaStar,
  FaChevronDown,
  FaChevronRight,
  FaTachometerAlt,
  FaStore,
  FaLifeRing,
  FaBars,
  FaEllipsisV,
} from "react-icons/fa";
import "./MainTheme.css";
import versionWebsite from "@/app/(fronted)/util/version";
import authManager from "@/app/(fronted)/util/cookie/auth";
import RouteManagement from "@/app/(fronted)/route/route";
import Breadcrumb from "@/app/(fronted)/component/Theme/Breadcrumb";
import Swal from "sweetalert2";
import toast from "react-hot-toast";

const MainTheme = ({ page: PageComponent }) => {
  const route = new RouteManagement();
  const router = useRouter();
  const [darkMode, setDarkMode] = useState(false);
  const [mouted, setMouted] = useState(false);
  const [openLeftMenu, setOpenLeftMenu] = useState(null);
  const [openRightMenu, setOpenRightMenu] = useState(null);
  const [activeLeft, setActiveLeft] = useState("dashboard");
  const [mobileLeftOpen, setMobileLeftOpen] = useState(false);
  const [mobileRightOpen, setMobileRightOpen] = useState(false);
  const [userName, setUserName] = useState(null);
  // Left menu items
  const [leftMenuItems, setleftMenuItems] = useState([]);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  // Right menu items
  const rightMenuItems = [
    {
      id: "notifications",
      icon: <FaBell />,
      label: "ការជូនដំណឹង",
      path: "/notifications",
      dropdown: [
        {
          label: "ជូនដំណឹងក្នុង APP",
          path: "/messages/1",
          icon: "💬",
        },
        {
          label: "កំណត់ការផ្ងើរចេញ",
          path: "/tasks/1",
          icon: "⏱️",
        },
      ],
    },

    {
      id: "support",
      icon: <FaLifeRing />,
      label: "ជំនួយការគាំទ្រ",
      path: "/support",
      dropdown: [{ label: "ទំនាក់ទំនង", path: "/contact", icon: "📧" }],
    },
    {
      id: "settings",
      icon: <FaCog />,
      label: "ការកំណត់",
      path: "/settings",
      dropdown: [
        { label: "អំពីគណនី", path: "/settings/profile", icon: "👤" },
        { label: "ប្តូរពាក្យសម្ងាត់", path: "/settings/account", icon: "🔒" },
        { label: "អំពីប្រព័ន្ធ", path: "/settings/appearance", icon: "💻" },
      ],
    },
  ];

  // Loading
  useEffect(() => {
    CheckMenuLeftBar();
    CheckName();
    CheckStyle();
  }, []);

  function CheckStyle() {
    setDarkMode(authManager.getModeStyle());
    setMouted(true);
  }

  function CheckName() {
    setUserName(authManager?.getUser()?.fullName);
  }

  function CheckMenuLeftBar() {
    const allRoutes = route.getAllRoutes();
    const tempList = [];

    allRoutes.map((row) => {
      var subMenu = [];
      row.menu.map((rowMenu) => {
        var isShow = rowMenu?.permission?.index;

        // Parent
        if (isShow) {
          subMenu.push({
            id: row.id,
            label: rowMenu?.title,
            path: rowMenu?.url?.index,
            icon: rowMenu?.icon,
          });
        }
      });

      if (subMenu.length > 0) {
        tempList.push({
          id: row.id,
          icon: row.icon,
          label: row.title,
          path: "/",
          dropdown: subMenu,
        });
      }
    });

    console.log(tempList);

    setleftMenuItems(tempList);
  }

  const handleNav = (path, id = null) => {
    router.push(path);
    if (id) setActiveLeft(id);
    setOpenLeftMenu(null);
    setOpenRightMenu(null);
    setMobileLeftOpen(false);
    setMobileRightOpen(false);
  };

  const handleLogoutClick = async () => {
    const result = await Swal.fire({
      className: "siemreap-regular",
      title: "តើអ្នកចង់ចាកចេញពីគណនី?",
      text: "អ្នកនឹងត្រូវចេញពីគណនី ប្រសិនបើយល់ព្រម!",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "យល់ព្រម",
      cancelButtonText: "បោះបង់",
      background: darkMode == false ? "white" : "#064e3b",
      color: darkMode == false ? "#064e3b" : "#fff",
      customClass: {
        popup: "shadow-2xl",
        confirmButton: "rounded-full px-6", // only extra styling, no background
        cancelButton: "rounded-full px-6",
      },
    });

    if (result.isConfirmed) {
      // Show loading popup
      Swal.fire({
        className: "moul-regular",
        width: "300px",
        title: "កំពុងចាកចេញ...",
        text: "សូមមេត្តារង់ចាំ",
        background: darkMode == false ? "white" : "#064e3b",
        color: darkMode == false ? "#064e3b" : "#fff",
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        },
        showConfirmButton: false,
      });

      authManager.clearAuth();
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    }
  };
  const toggleLeft = (id) => setOpenLeftMenu(openLeftMenu === id ? null : id);
  const toggleRight = (id) =>
    setOpenRightMenu(openRightMenu === id ? null : id);

  if (mouted) {
    return (
      <div
        className={`green-layout ${darkMode ? "dark" : ""}`}
        suppressHydrationWarning
      >
        {/* Header */}
        <header className="green-header">
          <div className="header-left">
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileLeftOpen(!mobileLeftOpen)}
            >
              <FaBars />
            </button>
            <div className="logo">
              <img
                src="/images/logo/logo.png"
                style={{ width: "40px", height: "40px", objectFit: "contain" }}
              />
              <label
                className="logo-text moul-regular"
                style={{ fontSize: "15px", lineHeight: "2" }}
              >
                {versionWebsite.title()}
              </label>
            </div>
          </div>
          <div className="header-right">
            <button
              className="mobile-right-btn"
              onClick={() => setMobileRightOpen(!mobileRightOpen)}
            >
              <FaEllipsisV />
            </button>
            <button
              className="theme-toggle"
              onClick={() => {
                setDarkMode(!darkMode);

                authManager.setCookie("mode-style", !darkMode, 100000);
              }}
            >
              {darkMode ? <FaSun /> : <FaMoon />}
            </button>
            <div className="user" onClick={() => handleNav("/profile")}>
              <div className="user-avatar">
                <RiAccountCircleLine />
              </div>
              <div className="user-details">
                <span className="moul-regular">{userName}</span>
                <small className="battambang-light">អ្នកគ្រប់គ្រង</small>
              </div>
            </div>
          </div>
        </header>

        <div className="green-main">
          {/* Left menu */}

          <aside
            className={`left-float-menu ${mobileLeftOpen ? "mobile-open" : ""}`}
          >
            <Breadcrumb mode={darkMode} all_route={route.getAllRoutes()} />
            <div className="menu-items">
              <hr style={{ color: "lightgray" }} />
              {leftMenuItems.map((item) => (
                <div key={item.id} className="menu-item-wrapper">
                  <div
                    className={`menu-trigger ${activeLeft === item.id ? "active" : ""}`}
                    onClick={() => {
                      if (item.dropdown) toggleLeft(item.id);
                      else handleNav(item.path, item.id);
                    }}
                  >
                    <span className="menu-icon" style={{ marginTop: "-5px" }}>
                      {item.icon}
                    </span>
                    <span className="menu-label siemreap-regular">
                      {item.label}
                    </span>
                    {/* {item.dropdown && (
                      <span className="menu-arrow">
                        {openLeftMenu === item.id ? (
                          <FaChevronDown />
                        ) : (
                          <FaChevronRight />
                        )}
                      </span>
                    )} */}
                  </div>
                  {/* {item.dropdown && openLeftMenu === item.id && ( */}
                  <div className="left-dropdown">
                    {item.dropdown.map((sub, idx) => (
                      <div
                        key={idx}
                        className="dropdown-link"
                        onClick={() => handleNav(sub.path, item.id)}
                      >
                        <span className="dd-icon" style={{ marginTop: "-5px" }}>
                          {sub.icon}
                        </span>
                        <span className="siemreap-regular">{sub.label}</span>
                        {sub.time && (
                          <span className="dd-time">{sub.time}</span>
                        )}
                      </div>
                    ))}
                  </div>
                  {/* )} */}
                </div>
              ))}
            </div>
            <div className="menu-footer">
              <div className="menu-trigger" onClick={handleLogoutClick}>
                <span className="menu-icon" style={{ marginTop: "-5px" }}>
                  <FaSignOutAlt />
                </span>
                <span className="menu-label siemreap-regular">ចាកចេញ</span>
              </div>
            </div>
          </aside>

          {/* Backdrops */}
          {mobileLeftOpen && (
            <div
              className="mobile-backdrop left-backdrop"
              onClick={() => setMobileLeftOpen(false)}
            />
          )}
          {mobileRightOpen && (
            <div
              className="mobile-backdrop right-backdrop"
              onClick={() => setMobileRightOpen(false)}
            />
          )}

          <main
            className="green-content"
            style={{ color: darkMode == true ? "white" : "black" }}
          >
            {<PageComponent />}
          </main>

          {/* Right menu */}
          <aside
            className={`right-float-menu ${mobileRightOpen ? "mobile-right-open" : ""}`}
          >
            {rightMenuItems.map((item) => (
              <div
                key={item.id}
                className="right-item-wrapper siemreap-regular"
              >
                <div
                  className="right-menu-trigger"
                  onClick={() => {
                    if (item.dropdown) toggleRight(item.id);
                    else handleNav(item.path);
                  }}
                >
                  <span className="right-icon">{item.icon}</span>
                  {item.badge && (
                    <span className="right-badge">{item.badge}</span>
                  )}
                </div>
                {item.dropdown && openRightMenu === item.id && (
                  <div className="right-dropdown">
                    <div className="dropdown-header">{item.label}</div>
                    {item.dropdown.map((sub, idx) => (
                      <div
                        key={idx}
                        className={`right-dd-item ${sub.isDivider ? "divider" : ""}`}
                        onClick={() => !sub.isDivider && handleNav(sub.path)}
                      >
                        <span className="dd-icon">{sub.icon}</span>
                        <div className="dd-text">
                          <span>{sub.label}</span>
                          {sub.preview && <small>{sub.preview}</small>}
                          {sub.time && (
                            <span className="dd-time">{sub.time}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </aside>
        </div>

        <footer className="green-footer">
          <span className="siemreap-regular">© ២០២៦ រក្សាសិទ្ធិគ្រប់យ៉ាង</span>
          <div className="footer-links">
            <span className="siemreap-regular">{versionWebsite.version()}</span>
          </div>
        </footer>
      </div>
    );
  } else {
    return null;
  }
};

export default MainTheme;
