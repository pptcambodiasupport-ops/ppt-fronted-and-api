// components/Breadcrumb.jsx
"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";

const Breadcrumb = ({ mode, all_route }) => {
  const pathname = usePathname();
  const [routeList, setRouteList] = useState([]);

  useEffect(() => {
    findingRoute();
  }, [pathname, all_route]);

  function findingRoute() {
    let list = [];

    all_route.forEach((parent) => {
      parent.menu.forEach((menuItem) => {
        if (menuItem?.url?.index === pathname) {
          let breadcrumbData = menuItem?.breadcrumb?.index;

          if (Array.isArray(breadcrumbData)) {
            // Ensure each crumb has an icon (use menuItem.icon as fallback)
            list = breadcrumbData.map((crumb) => ({
              ...crumb,
              icon: parent.icon || parent.icon,
            }));
          } else if (breadcrumbData && typeof breadcrumbData === "object") {
            // Attach menuItem icon to the single crumb
            list.push({
              ...breadcrumbData,
              icon: parent.icon || parent.icon,
            });
          } else {
            // Fallback: create crumb from menu item
            list.push({
              icon: menuItem.icon,
              url: menuItem.url.index,
              title: menuItem.title,
            });
          }
        } else if (menuItem?.url?.create === pathname) {
          let breadcrumbData = menuItem?.breadcrumb?.create;

          if (Array.isArray(breadcrumbData)) {
            // Ensure each crumb has an icon (use menuItem.icon as fallback)
            list = breadcrumbData.map((crumb) => ({
              ...crumb,
              icon: parent.icon || parent.icon,
            }));
          } else if (breadcrumbData && typeof breadcrumbData === "object") {
            // Attach menuItem icon to the single crumb
            list.push({
              ...breadcrumbData,
              icon: parent.icon || parent.icon,
            });
          } else {
            // Fallback: create crumb from menu item
            list.push({
              icon: menuItem.icon,
              url: menuItem.url.index,
              title: menuItem.title,
            });
          }
        } else {
          const regex = /\/(view|edit)\/[^/]+$/;
          const resultPath = pathname.replace(regex, "/$1");
          const resultEdit = String(menuItem?.url?.edit || "").replace(
            regex,
            "/$1",
          );
          const resultView = String(menuItem?.url?.view || "").replace(
            regex,
            "/$1",
          );

          if (resultPath == resultEdit) {
            let breadcrumbData = menuItem?.breadcrumb?.edit;

            if (Array.isArray(breadcrumbData)) {
              // Ensure each crumb has an icon (use menuItem.icon as fallback)
              list = breadcrumbData.map((crumb) => ({
                ...crumb,
                icon: parent.icon || parent.icon,
              }));
            } else if (breadcrumbData && typeof breadcrumbData === "object") {
              // Attach menuItem icon to the single crumb
              list.push({
                ...breadcrumbData,
                icon: parent.icon || parent.icon,
              });
            } else {
              // Fallback: create crumb from menu item
              list.push({
                icon: menuItem.icon,
                url: menuItem.url.index,
                title: menuItem.title,
              });
            }
          } else if (resultPath == resultView) {
            let breadcrumbData = menuItem?.breadcrumb?.view;

            if (Array.isArray(breadcrumbData)) {
              // Ensure each crumb has an icon (use menuItem.icon as fallback)
              list = breadcrumbData.map((crumb) => ({
                ...crumb,
                icon: parent.icon || parent.icon,
              }));
            } else if (breadcrumbData && typeof breadcrumbData === "object") {
              // Attach menuItem icon to the single crumb
              list.push({
                ...breadcrumbData,
                icon: parent.icon || parent.icon,
              });
            } else {
              // Fallback: create crumb from menu item
              list.push({
                icon: menuItem.icon,
                url: menuItem.url.index,
                title: menuItem.title,
              });
            }
          }
        }
      });
    });

    setRouteList(list);
  }

  function setUpBreadCrumb() {
    if (routeList.length === 0) return null;

    return routeList.map((row, index) => (
      <span key={index}>
        {row.url ? (
          <Link
            className="siemreap-regular"
            href={row.url}
            style={{
              color: mode ? "#80c9b6" : "#80938e",
              fontSize: "12px",
              textDecoration: "none",
            }}
          >
            {index == 0 ? row.icon : ""} {row.title}
          </Link>
        ) : (
          <span style={{ fontWeight: "bold" }}>{row.title}</span>
        )}
        {index < routeList.length - 1 && (
          <span
            className="siemreap-regular"
            style={{
              color: mode ? "#80c9b6" : "#80938e",
              fontSize: "12px",
              margin: "0 5px",
            }}
          >
            /
          </span>
        )}
      </span>
    ));
  }

  return (
    <div
      style={{
        marginBottom: "-20px",
        color: mode === true ? "white" : "#064e3b",
      }}
    >
      {setUpBreadCrumb()}
    </div>
  );
};

export default Breadcrumb;
