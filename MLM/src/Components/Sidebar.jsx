import React, { useState, useContext } from "react";
import {
  Menu,
  X,
  LayoutDashboard,
  Wallet,
  User,
  PieChart,
  Settings,
  LogOut,
  ChevronDown,
  ChevronUp,
  CreditCard,
  Building2,
  FileText,
  LineChart,
  Banknote,
  Search,
} from "lucide-react";
import ToggleBtn from "./ToggleBtn";
import Mycontext from "../Context/Mycontext";

const mainMenuItems = [
  { name: "Dashboard", icon: LayoutDashboard, key: "Dashboard" },
  {
    name: "My Account",
    icon: User,
    key: "my-account",
    submenu: [
      { name: "Open Trading Account", key: "my-account/open-trading" },
      { name: "My Accounts", key: "my-account/accounts" },
      { name: "Account Overview", key: "my-account/overview" },
    ],
  },
  { name: "My Wallet", icon: Wallet, key: "my-wallet" },
  { name: "Account Analytics", icon: PieChart, key: "account-analytics" },
  { name: "Payment Details", icon: CreditCard, key: "payment-details" },
  {
    name: "Funds",
    icon: Banknote,
    key: "funds",
    submenu: [
      { name: "Deposit", key: "funds/deposit" },
      { name: "Withdrawal", key: "funds/withdrawal" },
      { name: "Internal Transfer", key: "funds/transfer" },
      { name: "Transaction History", key: "funds/history" },
    ],
  },
  { name: "KYC", icon: FileText, key: "kyc" },
  {
    name: "IN Dashboard",
    icon: Building2,
    key: "in-dashboard",
    submenu: [{ name: "Advanced IN Dashboard", key: "in-dashboard/advanced" }],
  },
  {
    name: "Analytics",
    icon: LineChart,
    key: "analytics",
    submenu: [{ name: "Trading Analysis", key: "analytics/trading" }],
  },
  {
    name: "Settings",
    icon: Settings,
    key: "settings",
    submenu: [{ name: "Profile", key: "settings/profile" }],
  },
];

// --- MenuItem component ---
const MenuItem = ({
  name,
  icon: Icon,
  menuKey,
  activePage,
  setActivePage,
  setIsOpen,
  mode,
  isSubItem = false,
}) => {
  const isActive = activePage === menuKey;

  const activeClasses =
    "bg-indigo-600 text-white font-medium shadow-md transition-all duration-150";
  const defaultClasses =
    mode === "dark"
      ? "text-gray-300 hover:bg-gray-800"
      : "text-gray-700 hover:bg-gray-100";
  const subItemClasses =
    mode === "dark"
      ? "text-gray-400 hover:bg-gray-800"
      : "text-gray-600 hover:bg-gray-100";

  const classes = isActive
    ? activeClasses
    : isSubItem
    ? subItemClasses
    : defaultClasses;

  const iconColor = isActive
    ? "text-white"
    : mode === "dark"
    ? "text-gray-300"
    : "text-gray-600";

  return (
    <button
      onClick={() => {
        setActivePage(menuKey);
        setIsOpen(false);
      }}
      className={`flex items-center w-full px-3 py-2 text-sm rounded-lg transition-colors duration-150 ${classes}`}
      style={{ paddingLeft: isSubItem ? "1.5rem" : "0.75rem" }}
    >
      {Icon && <Icon className={`w-4 h-4 mr-3 ${iconColor}`} />}
      {name}
    </button>
  );
};

// --- Collapsible MenuGroup ---
const MenuGroup = ({ item, activePage, setActivePage, setIsOpen, mode }) => {
  const isSubMenuActive = item.submenu.some((sub) => sub.key === activePage);
  const [isOpen, setIsOpenLocal] = useState(isSubMenuActive);

  const toggleOpen = (e) => {
    e.preventDefault();
    setIsOpenLocal(!isOpen);
  };

  const groupClasses = `
    flex items-center justify-between w-full px-3 py-2 text-sm rounded-lg cursor-pointer transition-colors duration-150
    ${mode === "dark" ? "text-gray-200 hover:bg-gray-800" : "text-gray-700 hover:bg-gray-100"}
  `;

  return (
    <div className="mb-1">
      <div className={groupClasses} onClick={toggleOpen}>
        <div className="flex items-center">
          <item.icon className="w-4 h-4 mr-3" />
          <span className="font-medium">{item.name}</span>
        </div>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 ml-2" />
        ) : (
          <ChevronDown className="w-4 h-4 ml-2" />
        )}
      </div>

      {isOpen && (
        <div className="ml-4 mt-1 space-y-1">
          {item.submenu.map((subItem) => (
            <MenuItem
              key={subItem.key}
              name={subItem.name}
              menuKey={subItem.key}
              activePage={activePage}
              setActivePage={setActivePage}
              setIsOpen={setIsOpen}
              mode={mode}
              isSubItem
            />
          ))}
        </div>
      )}
    </div>
  );
};

// --- Sidebar main component ---
export default function Sidebar({
  isOpen,
  setIsOpen,
  activePage,
  setActivePage,
}) {
  const { mode } = useContext(Mycontext);
  return (
    <>
      {/* Mobile collapsed (icons-only) bar: visible when sidebar is closed on small screens */}
      {!isOpen && (
        <div
          className={`md:hidden fixed top-0 left-0 h-full w-18 p-2 z-40 flex flex-col items-center justify-start space-y-3 transition-all duration-200 ${
            mode === "dark" ? "bg-gray-900 border-r border-gray-700 text-white" : "bg-white border-r border-gray-200 text-gray-700"
          }`}
        >
          {/* Open full sidebar button */}
          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open sidebar"
            className={`w-8 h-8 rounded-md flex items-center justify-center mt-2 ${
              mode === "dark" ? "bg-gray-800 text-gray-200" : "bg-gray-100 text-gray-700"
            }`}
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Icon list (scrollable) */}
          <div className="mt-2 w-full overflow-y-auto flex-1 flex flex-col items-center gap-2 py-2">
            {mainMenuItems.map((item) => {
              const isActive = activePage === item.key;
              const Icon = item.icon;
              return (
                <button
                  key={item.key}
                  onClick={() => {
                    setActivePage(item.key);
                  }}
                  title={item.name}
                  className={`w-10 h-10 rounded-md flex items-center justify-center transition-colors duration-150 ${
                    isActive
                      ? "bg-indigo-600 text-white"
                      : mode === "dark"
                      ? "text-gray-300 hover:bg-gray-800"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {Icon && <Icon className="w-5 h-5" />}
                </button>
              );
            })}
          </div>

          {/* Footer small area: logout and toggle (icons only) */}
          <div className="w-full flex flex-col items-center gap-2 mb-3">
            <button
              onClick={() => setActivePage("logout")}
              title="Logout"
              className={`w-10 h-10 rounded-md flex items-center justify-center ${
                mode === "dark" ? "text-gray-300 hover:bg-gray-800" : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <LogOut className="w-5 h-5" />
            </button>
            {/* <div className="w-10 h-10 flex items-center justify-center">
              <ToggleBtn />
            </div> */}
          </div>
        </div>
      )}
      {/* Hamburger Button
      <button
        className={`md:hidden fixed top-4 -left-3 z-40 p-2 rounded-md border shadow-sm ${
          mode === "dark"
            ? "bg-gray-800 border-gray-700 text-gray-300"
            : "bg-white border-gray-200 text-gray-700"
        }`}
        onClick={() => setIsOpen(true)}
      >
        <Menu className="w-5 h-5 pl-1" />
      </button> */}

      {/* Sidebar Container */}
      <div
        className={`fixed top-0 left-0 h-full w-64 p-4 z-30 flex flex-col transform transition-transform duration-300 ease-in-out border-r ${
          mode === "dark"
            ? "bg-gray-900 border-gray-700 text-white"
            : "bg-white border-gray-200 text-gray-700"
        } ${isOpen ? "translate-x-0" : "-translate-x-full"} 
          md:translate-x-0 md:static md:w-64`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4 p-1">
          {/* <img
            src="./OXO-Dark.webp"
            alt="Logo"
            className={`${mode === "dark" ? "hidden" : "block"} h-20 w-auto`}
          /> */}
          <span className={`${mode === "dark" ? "hidden" : "block"} text-2xl font-bold w-auto`}>OXO</span>
          <span className={`${mode === "dark" ? "block" : "hidden"} w-auto text-2xl font-bold`}>OXO</span>
          {/* <img
            src="./OXO.png"
            alt="Logo Dark"
            className={`${mode === "dark" ? "block" : "hidden"} h-20 w-auto`}
          /> */}
          <button
            className={`md:hidden ${
              mode === "dark"
                ? "text-gray-400 hover:text-white"
                : "text-gray-600 hover:text-gray-900"
            }`}
            onClick={() => setIsOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Box */}
        {/* <div className="mb-4 relative">
          <input
            type="text"
            placeholder="Search..."
            className={`w-full p-3 pl-10 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
              mode === "dark"
                ? "bg-gray-800 border-gray-700 text-gray-100 placeholder-gray-400"
                : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
            }`}
          />
          <Search
            className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${
              mode === "dark" ? "text-gray-100" : "text-gray-400"
            }`}
          />
        </div> */}

        {/* Menu */}
        <div className="flex-grow overflow-y-auto pr-2 space-y-1">
          {mainMenuItems.map((item) =>
            item.submenu ? (
              <MenuGroup
                key={item.key}
                item={item}
                activePage={activePage}
                setActivePage={setActivePage}
                setIsOpen={setIsOpen}
                mode={mode}
              />
            ) : (
              <MenuItem
                key={item.key}
                name={item.name}
                icon={item.icon}
                menuKey={item.key}
                activePage={activePage}
                setActivePage={setActivePage}
                setIsOpen={setIsOpen}
                mode={mode}
              />
            )
          )}
        </div>

        {/* Footer */}
        <div
          className={`mt-4 pt-4 border-t space-y-2 ${
            mode === "dark" ? "border-gray-700" : "border-gray-200"
          }`}
        >
          <MenuItem
            name="Logout"
            icon={LogOut}
            menuKey="logout"
            activePage={activePage}
            setActivePage={setActivePage}
            setIsOpen={setIsOpen}
            mode={mode}
          />
          <div
            className={`flex items-center justify-between p-3 rounded-lg ${
              mode === "dark"
                ? "bg-gray-800 text-gray-200"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            <div className="flex items-center gap-3">
              <ToggleBtn />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 md:hidden z-20"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
