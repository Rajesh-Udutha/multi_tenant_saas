import { Activity, Bell, CircleUserRound, Globe2, LogOut, MessageCircleQuestion, Settings } from "lucide-react";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useClickOutside } from "../../hooks/useClickOutside";
import { cn } from "../../utils";
import { Dropdown } from "../form/ui/dropdown/Dropdown";
import { DropdownItem } from "../form/ui/dropdown/DropdownItem";
import { useAuth } from "../../context/AuthContext";

const itemClass = "group flex items-center gap-3 rounded-lg px-3 py-2 text-theme-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-200";

export default function UserDropdown() {
  const {user, loading, logout} = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  
  

  const closeDropdown = () => {
    setIsOpen(false);
  };

  const menuItems = [
    { label: "Profile", path: "/profile", Icon: CircleUserRound },
    { label: "Settings", path: "/settings", Icon: Settings },
    { label: "Notifications", path: "/notifications", Icon: Bell },
    { label: "Activity Log", path: "/activity_log", Icon: Activity },
    { label: "Support", path: "/support", Icon: MessageCircleQuestion },
  ];


  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={toggleDropdown}
        className="dropdown-toggle flex items-center text-gray-700 dark:text-gray-400"
        aria-expanded={isOpen}
        aria-haspopup="menu"
      >
        <span className="me-3 h-11 w-11 overflow-hidden rounded-full">
          <img src="/images/user/owner.png" alt="User" />
        </span>
        <span className="me-1 block text-theme-sm font-medium">{user ? user.name : "Steve"}</span>
        <svg
          className={`stroke-gray-500 transition-transform duration-200 dark:stroke-gray-400 ${isOpen ? "rotate-180" : ""}`}
          width="18"
          height="20"
          viewBox="0 0 18 20"
          fill="none"
          aria-hidden="true"
        >
          <path d="M4.3125 8.65625L9 13.3437L13.6875 8.65625" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <Dropdown
        isOpen={isOpen}
        onClose={closeDropdown}
        className="absolute inset-e-0 mt-4.25 flex w-68 flex-col rounded-2xl border border-gray-200 bg-white p-3 shadow-theme-lg dark:border-gray-800 dark:bg-gray-dark"
      >
        <div className="border-b border-gray-200 px-2 pb-3 dark:border-gray-800">
          <span className="block text-theme-sm font-medium text-gray-700 dark:text-gray-200">{user ? user.name :"Steve"}</span>
          <span className="mt-0.5 block text-theme-xs text-gray-500 dark:text-gray-400">{user ? user.email : "test@gmail.com"}</span>
        </div>

        <ul className="flex flex-col gap-1 border-b border-gray-200 py-3 dark:border-gray-800" role="menu">
          {menuItems.map(({ label, path, Icon }) => (
            <li key={path} role="none">
              <DropdownItem
                onItemClick={closeDropdown}
                tag="a"
                to={path}
                className={itemClass}
              >
                <Icon size={19} className="text-gray-500 group-hover:text-gray-700 dark:text-gray-400 dark:group-hover:text-gray-200" aria-hidden="true" />
                {label}
              </DropdownItem>
            </li>
          ))}
        </ul>

        <Link
          to="/login"
          onClick={closeDropdown}
          className={`${itemClass} mt-2 text-error-600 dark:text-error-400`}
          role="menuitem"
        >
          <LogOut size={19} aria-hidden="true" />
          SignOut
        </Link>
      </Dropdown>
    </div>
  );
}
