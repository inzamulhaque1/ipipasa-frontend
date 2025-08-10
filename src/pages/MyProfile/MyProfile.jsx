import React, { useState, useEffect } from "react";
import { Lock, ShoppingBag, History, User, Gift, LogOut, Menu, X } from "lucide-react";
import ProfileDashboard from "./components/ProfileDashboard";
import Order from "./components/Order";
import AffiliateOrders from "./components/AffiliateOrders";
import PaymentHistory from "./components/PaymentHistory";
import PersonalInfo from "./components/PersonalInfo";
import RewardsPage from "./components/Rewards";

const MyProfile = () => {
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      if (window.innerWidth > 768) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const menuItems = [
    { label: "Dashboard", icon: <Lock size={18} />, key: "dashboard" },
    { label: "Orders", icon: <ShoppingBag size={18} />, key: "orders" },
    {
      label: "Affiliate Orders",
      icon: <ShoppingBag size={18} />,
      key: "affiliate-orders",
    },
    {
      label: "Payment History",
      icon: <History size={18} />,
      key: "payment-history",
    },
    { label: "Personal Info", icon: <User size={18} />, key: "personal-info" },
    { label: "Reward", icon: <Gift size={18} />, key: "reward" },
    { label: "Logout", icon: <LogOut size={18} />, key: "logout" },
  ];

  const renderContent = () => {
    switch (activeMenu) {
      case "orders":
        return <Order />;
      case "dashboard":
        return <ProfileDashboard />;
      case "affiliate-orders":
        return <AffiliateOrders />;
      case "payment-history":
        return <PaymentHistory />;
      case "personal-info":
        return <PersonalInfo />;
      case "reward":
        return (
          <RewardsPage></RewardsPage>
        );
      case "logout":
        return (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Logout</h2>
            <p className="text-gray-600 mb-4">Are you sure you want to logout?</p>
            <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors">
              Confirm Logout
            </button>
          </div>
        );
      default:
        return (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Welcome to Your Profile</h2>
            <p className="text-gray-600">Select a menu item to get started.</p>
          </div>
        );
    }
  };

  const handleMenuClick = (key) => {
    setActiveMenu(key);
    if (windowWidth <= 768) {
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row bg-gray-100 min-h-screen">
      {/* Mobile Header */}
      <header className="md:hidden bg-white shadow-sm p-4 flex justify-between items-center">
        <h1 className="text-xl font-semibold text-gray-800">My Profile</h1>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-gray-600 hover:text-gray-800"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black bg-opacity-50">
          <div className="bg-white h-full w-4/5 max-w-sm p-4 overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold">Menu</h2>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>
            <nav className="space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => handleMenuClick(item.key)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200 w-full text-left ${
                    activeMenu === item.key
                      ? "bg-[#3AB549] text-white"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-800"
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 pt-10 bg-white shadow-lg p-4">
        <h2 className="text-xl font-semibold mb-6 px-4">My Profile</h2>
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.key}
              onClick={() => handleMenuClick(item.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 w-full text-left ${
                activeMenu === item.key
                  ? "bg-[#3AB549] text-white"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-800"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6">
        <div className="max-w-6xl mx-auto">
          {/* Mobile Breadcrumb */}
          {windowWidth <= 768 && (
            <div className="mb-4 text-sm text-gray-500">
              {menuItems.find(item => item.key === activeMenu)?.label || "Dashboard"}
            </div>
          )}
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default MyProfile;