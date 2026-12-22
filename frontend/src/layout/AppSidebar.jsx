import { useSidebar } from "../context/SidebarContext";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Award, Bell, Box as BoxCubeIcon, Briefcase, Building, Building2, CalendarCheck, CalendarPlus, Calendar as CalenderIcon, ChevronDown as ChevronDownIcon, CircleUser, Clock, Contact, FileCheck, FileText, FolderKanban, LayoutGrid as GridIcon, History, KeyRound, MoreHorizontal as HorizontaLDots, icons, IdCardLanyard, Layers, List as ListIcon, Network, FileText as PageIcon, PieChart as PieChartIcon, Plug as PlugInIcon, Receipt, Repeat, Scale, ScrollText, Settings, ShieldAlert, ShieldCheck, Sliders, Table as TableIcon, CircleUser as UserCircleIcon, UserCog, Users, Clipboard, ClipboardList, ListChecks, BookCheck } from "lucide-react";

import { cn } from "../utils";


const navItems = [
  {
    icon: <GridIcon fontSize={24} />,
    name: "Dashboard",
    key: "dashboard",
    path: "/dashboard"
  },
  {
    icon: <Building2 fontSize={24} />,
    name: "Company Management",
    key: "company_management",
    subItems: [
      { name: "Companies", path: "/company", key: "companies" , icon:<Building size={16} />},
      { name: "Subscription Plans", path: "/subscriptions/plans", key: "subscription_plans", icon:<Layers size={16} /> },
      { name: "Subscriptions", path: "/subscriptions/active", key: "subscription_active", icon: <Repeat size={16} /> }
    ]
  },
  {
    icon: <Users fontSize={24} />,
    name: "Employee Management",
    key: "employee_management",
    subItems: [
      { name: "Users", path: "/users", key: "users", icon:<UserCog size={16} /> },
      { name: "Employee Profiles", path: "/employee_profiles", key: "employees", icon:<Contact size={16} /> },
      { name: "Departments", path: "/departments", key: "departments", icon: <Network size={16} /> },
      { name: "Designations", path: "/designations", key: "designations", icon : <Award size={16} /> },
    ]
  },
 
  {
    icon: <Briefcase fontSize={24} />,
    name: "Project Management",
    key: "project_management",
    subItems: [
      { name: "Projects", path: "/projects", key: "projects", icon:<FolderKanban size={16} /> },
      { name: "Project Members", path: "/project_members", key: "project_members", icon: <Users size={16} /> },
      { name: "Performance Reviews", path: "/reviews", key: "reviews", icon:<FileCheck size={16} /> }
    ]
  },
  {
    icon: <CalendarCheck fontSize={24} />,
    name: "Attendance & Leave",
    key: "attendance_leave",
    subItems: [
      { name: "Attendance", path: "/attendance", key: "attendance", icon:<Clock size={16} /> },
      { name: "Leave Types", path: "/leave_types", key: "leave_types", icon:<Sliders size={16} /> },
      { name: "Leave Requests", path: "/leave_requests", key: "leave_requests", icon: <CalendarPlus size={16} /> },
      { name: "Leave Balance", path: "/leave_balance", key: "leave_balance" , icon: <Scale size={16} />},
    ]
  },
  {
    icon: <Receipt fontSize={24} />,
    name: "Payroll",
    key: "payroll",
    subItems: [
      { name: "Payslips", path: "/payslips", key: "payslips", icon: <FileText size={16}/> },
      { name: "Form 16", path: "/form_16", key: "form_16", icon: <ScrollText size={16} /> }
    ]
  },
 
   {
     icon: <ShieldCheck fontSize={24} />,
     name: "Roles & Permissions",
     key: "roles_permissions",
     subItems: [
       { name: "Roles", path: "/roles", key: "roles", icon: <ShieldCheck size={16} /> },
       { name: "Assign Roles", path: "/user_roles", key: "user_roles", icon: <UserCog size={16} /> },
       { name: "Permissions", path: "/permissions", key: "permissions", icon: <KeyRound size={16} /> },
       { name: "Assign Permissions", path: "/role_permissions", key: "role_permissions", icon: <ShieldAlert size={16} /> },
     ]
   },
   {
     icon: <FileText fontSize={24} />,
    name: "Document Center",
    key: "document_center",
    path:"/documents"
  }


]


const AppSidebar = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered, setIsMobileOpened } = useSidebar();
  const location = useLocation();
  const [openSubmenu, setOpenSubmenu] = useState(null)
  const subMenuRef = useRef({})
  const [subMenuHeight, setSubMenuHeight] = useState({})

  useEffect(() => {
    if (isMobileOpen) {
      setIsMobileOpened(false)
    }
  }, [location.pathname])

  const isActive = useCallback((path) => location.pathname === path, [location.pathname])

  useEffect(() => {
    let matchedIndex = false;

    navItems.forEach((nav, index) => {
      if (nav.subItems) {
        nav.subItems.forEach((subItem) => {
          if (isActive(subItem.path)) {
            matchedIndex = index;
          }
        })
      }
    })

    setOpenSubmenu(matchedIndex);
  }, [location.pathname, isActive])

  useEffect(() => {
    if (openSubmenu !== null && subMenuRef.current[openSubmenu]) {
      setSubMenuHeight((prevHeights) => ({
        ...prevHeights,
        [openSubmenu]: subMenuRef.current[openSubmenu]?.scrollHeight || 0,
      }))
    }

  }, [openSubmenu])

  const handleSubmenuToggle = (index) => {
    setOpenSubmenu((prev) => (prev === index ? null : index));
  }


  const renderMenuItems = (items) => {
    return (
      <ul className="flex flex-col gap-1">
        {items.map((nav, index) => {
          const isSubOpen = openSubmenu === index;
          return (
            <li key={nav.name}>
              {nav.subItems ? (
            
            <button
              onClick={() => handleSubmenuToggle(index)}
              className={`group menu-item ${
                isSubOpen ? "menu-item-active" : "menu-item-inactive"
              } cursor-pointer ${
                !isExpanded && !isHovered
                  ? "xl:justify-center"
                  : "xl:justify-start"
              }`}
            >
              <span
                className={`menu-item-icon-size ${
                 isSubOpen
                    ? "menu-item-icon-active"
                    : "menu-item-icon-inactive"
                }`}
              >
                
                {nav.icon}
              </span>

              {(isExpanded || isHovered || isMobileOpen) && (
                <span className="menu-item-text">
                 {nav.name}
                </span>
              )}
              {nav.new && (isExpanded || isHovered || isMobileOpen) && (
                <span
                  className={`absolute inset-e-10 ms-auto ${
                    isSubOpen
                      ? "menu-dropdown-badge-active"
                      : "menu-dropdown-badge-inactive"
                  } menu-dropdown-badge`}
                >
                  {t("sidebar.badges.new")}
                </span>
              )}
              {(isExpanded || isHovered || isMobileOpen) && (
                <ChevronDownIcon
                  className={`ms-auto h-5 w-5 transition-transform duration-200 ${
                    isSubOpen
                      ? "rotate-180 text-brand-500"
                      : ""
                  }`}
                />
              )}
            </button>
          ) : (
            nav.path && (
              <Link
                to={nav.path}
                target={nav.target}
                className={`group menu-item ${
                  isActive(nav.path) ? "menu-item-active" : "menu-item-inactive"
                }`}
              >
                <span
                  className={`menu-item-icon-size ${
                    isActive(nav.path)
                      ? "menu-item-icon-active"
                      : "menu-item-icon-inactive"
                  }`}
                >
                  {nav.icon}
                </span>
                {(isExpanded || isHovered || isMobileOpen) && (
                  <span className="menu-item-text">
                   {nav.name}
                  </span>
                )}
              </Link>
            )
          )}
          {nav.subItems && (isExpanded || isHovered || isMobileOpen) && (
            <div
              ref={(el) => {
                subMenuRef.current[index] = el;
              }}
              className="overflow-hidden transition-all duration-300"
              style={{
                height: isSubOpen ? `${subMenuHeight[index] || 0}px` : "0px",
              }}
            >
              <ul className="ms-9 mt-2 space-y-1">
                {nav.subItems.map((subItem) => (
                  <li key={subItem.name}>
                    <Link
                      to={subItem.path}
                      target={subItem.target}
                      className={`menu-dropdown-item flex items-center gap-2.5 ${
                        isActive(subItem.path)
                          ? "menu-dropdown-item-active"
                          : "menu-dropdown-item-inactive"
                      }`}
                    >
                      {/* Submenu Item Icon */}
        {subItem.icon && (
          <span className="shrink-0 text-gray-500 dark:text-gray-400">
            {subItem.icon}
          </span>
        )}
         <span className="truncate">
                      {subItem.name}
                        </span>
                      <span className="ms-auto flex items-center gap-1">
                        {subItem.new && (
                          <span
                            className={`ms-auto ${
                              isActive(subItem.path)
                                ? "menu-dropdown-badge-active"
                                : "menu-dropdown-badge-inactive"
                            } menu-dropdown-badge`}
                          >
                          </span>
                        )}
                        {subItem.pro && (
                          <span
                            className={`ms-auto ${
                              isActive(subItem.path)
                                ? "menu-dropdown-badge-pro-active"
                                : "menu-dropdown-badge-pro-inactive"
                            } menu-dropdown-badge-pro`}
                          >
                          </span>
                        )}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

            </li>
          )
        })}

      </ul>
    );
  }

  return (
    <aside
      className={cn(
        "fixed inset-s-0 top-0 z-50 flex h-screen flex-col border-e border-gray-200 bg-white px-5 text-gray-900 transition-all duration-300 ease-in-out xl:translate-x-0 xl:rtl:translate-x-0 dark:border-gray-800 dark:bg-gray-900",
        isExpanded || isMobileOpen ? "w-72.5" : isHovered ? "w-72.5" : "w-22.5",
        isMobileOpen
          ? "translate-x-0"
          : "-translate-x-full rtl:translate-x-full",
      )}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={cn(
          "",
          !isExpanded && !isHovered ? "xl:justify-center" : "justify-start",
        )}
      >
        <Link to="/">
         {isExpanded || isHovered || isMobileOpen ? (
            <>
               <div className="flex max-w-xs flex-col items-center p-5">
                       <div className="p-2 w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-md shadow-indigo-200 group-hover:scale-105 transition-transform">
              <Building2 className="w-10 h-10 text-white" />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-slate-900">
              Multi<span className="text-indigo-600">Tenant</span>
            </span>
                    </div>
            </>
         ):(
             <div className="flex max-w-xs flex-col items-center p-5">
                       <div className="p-2 w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-md shadow-indigo-200 group-hover:scale-105 transition-transform">
              <Building2 className="w-10 h-10 text-white" />
            </div>
            <span className="font-extrabold text-xs tracking-tight text-slate-900">
              Multi<span className="text-indigo-600">Tenant</span>
            </span>
                    </div>
         )}
            
        </Link>
      </div>

      <div className="no-scrollbar flex flex-col overflow-y-auto duration-300 ease-linear">
        <nav className="mb-6">
          <div className="flex flex-col gap-4">
            <div>
              <h2
                className={`mb-4 flex text-xs leading-5 text-gray-400 uppercase ${!isExpanded && !isHovered
                    ? "xl:justify-center"
                    : "justify-start"
                  }`}
              >
               
              </h2>
              {renderMenuItems(navItems)}
            </div>

           
          </div>
        </nav>


      </div>
    </aside>
  )
}

export default AppSidebar;