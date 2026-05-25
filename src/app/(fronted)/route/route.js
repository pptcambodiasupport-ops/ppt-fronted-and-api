// RouteManagement.js
"use client";
import Summary from "@/app/(fronted)/dashboard/summary/page";

import Users from "@/app/(fronted)/dashboard/users/page";
import UsersCreate from "@/app/(fronted)/dashboard/users/create/page";
import UsersEdit from "@/app/(fronted)/dashboard/users/edit/[id]/page";
import UsersView from "@/app/(fronted)/dashboard/users/view/[id]/page";
import authManager from "@/app/(fronted)/util/cookie/auth";
//Icon
import { MdDashboard } from "react-icons/md";
import { FaUsers } from "react-icons/fa";
import { MdAccountCircle } from "react-icons/md";
import { FaChartBar } from "react-icons/fa";
class RouteManagement {
  routeList() {
    return [
      {
        icon: <MdDashboard />,
        id: "summary",
        title: "ផ្ទាំងស្ថិតិ",
        menu: [
          {
            title: "សង្ខេប",
            icon: <FaChartBar />,
            url: {
              index: "/dashboard/summary",
              create: null,
              edit: null,
              view: null,
            },
            permission: {
              index: true,
              create: false,
              edit: false,
              view: false,
              delete: false,
            },
            component: {
              index: <Summary user={"currentUser"} />,
              create: null,
              edit: null,
              view: null,
            },
            breadcrumb: {
              index: [
                {
                  title: "ផ្ទាំងស្ថិតិ",
                  url: "/dashboard/summary",
                },
                {
                  title: "សង្ខេប​",
                  url: "#",
                },
              ],
              create: null,
              edit: null,
              view: null,
            },
          },
        ],
      },
      {
        icon: <FaUsers />,
        id: "users",
        title: "អ្នកប្រើប្រាស់ប្រព័ន្ធ",
        menu: [
          {
            title: "គណនី",
            icon: <MdAccountCircle />,
            url: {
              index: "/dashboard/users",
              create: "/dashboard/users/create",
              edit: "/dashboard/users/edit/:id",
              view: "/dashboard/users/view/:id",
            },

            permission: {
              index: true,
              create: true,
              edit: true,
              view: true,
              delete: true,
            },

            component: {
              index: <Users />,
              create: <UsersCreate />,
              edit: <UsersEdit />,
              view: <UsersView />,
            },

            breadcrumb: {
              index: [
                {
                  title: "អ្នកប្រើប្រាស់ប្រព័ន្ធ",
                  url: "/dashboard/users",
                },
                {
                  title: "គណនី",
                  url: "/dashboard/users",
                },
                {
                  title: "បញ្ជី",
                  url: "#",
                },
              ],
              create: [
                {
                  title: "អ្នកប្រើប្រាស់ប្រព័ន្ធ",
                  url: "/dashboard/users",
                },
                {
                  title: "គណនី",
                  url: "/dashboard/users",
                },
                {
                  title: "បង្កើតថ្មី",
                  url: "#",
                },
              ],
              edit: [
                {
                  title: "អ្នកប្រើប្រាស់ប្រព័ន្ធ",
                  url: "/dashboard/users",
                },
                {
                  title: "គណនី",
                  url: "/dashboard/users",
                },
                {
                  title: "កែប្រែ",
                  url: "#",
                },
              ],
              view: [
                {
                  title: "អ្នកប្រើប្រាស់ប្រព័ន្ធ",
                  url: "/dashboard/users",
                },
                {
                  title: "គណនី",
                  url: "/dashboard/users",
                },
                {
                  title: "ពិនិត្យ",
                  url: "#",
                },
              ],
            },
          },
        ],
      },
    ];
  }

  // Helper method to get all routes
  getAllRoutes() {
    return this.routeList();
  }

  // Helper method to get route by id
  getRouteById(id) {
    return this.routeList().find((route) => route.id === id);
  }

  // Helper method to check permission
  hasPermission(routeId, action = "index") {
    const route = this.getRouteById(routeId);
    return route?.permission?.[action] || false;
  }
}

export default RouteManagement;
