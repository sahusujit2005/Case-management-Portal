

import React, { useState, useEffect } from "react";
import { Home, FileText, FolderPlus, Settings, LogOut, Calendar, ClipboardList, MessageSquareText, BarChart2, Bell } from "lucide-react"; // Bell icon is used for hearings
import { Link, useNavigate } from "react-router-dom";

const navItems = [
  // { name: "Dashboard", path: "/", icon: Home },
  { name: "My Cases", path: "/mycases", icon: FileText },
  { name: "Create Case", path: "/createcase", icon: FolderPlus },
  // { name: "Tasks", path: "/tasks", icon: ClipboardList },
  { name: "Judgment", path: "/judgement", icon: Calendar },
  // { name: "Reports", path: "/reports", icon: BarChart2 },
  { name: "Messages", path: "/messages", icon: MessageSquareText },
  // { name: "Settings", path: "/settings", icon: Settings },
  { name: "Scheduled Hearings", path: "/hearings", icon: Bell }, // "Scheduled Hearings" option added
];

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

   

    const fetchProfile = async () => {
      const response = await fetch("http://localhost:8080/api/profile/me", {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch profile");
      }

      const data = await response.json();

      // Handle image URL: prepend base URL if it's a relative path
      const imageUrl = data.imageUrl
        ? data.imageUrl.startsWith("http")
          ? data.imageUrl
          : `http://localhost:8080${data.imageUrl}`
        : "https://randomuser.me/api/portraits/men/1.jpg";

      setProfile({ ...data, imageUrl });
    };

    fetchProfile().catch((error) => {
      console.error(error);
    });
  }, [navigate]);


  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };
  if (!profile) return <div>Loading...</div>;

  return (
    <div
      className={`${
        isOpen ? "w-64" : "w-20"
      } bg-indigo-900 text-white fixed h-full transition-all duration-300 flex flex-col`}
    >
      {/* Top Section */}
      <div className="flex items-center justify-between p-4">
        <button onClick={toggleSidebar} className="text-white focus:outline-none">
          <span className="text-3xl">☰</span>
        </button>
        {isOpen && <h1 className="text-xl font-bold">Menu</h1>}
      </div>

      <Link to="/profile" className="flex flex-col items-center py-4 border-b border-indigo-700 hover:bg-indigo-800 transition-all">
  <img
    src={profile.imageUrl}
    alt="User"
    className={`cursor-pointer rounded-full border-4 border-white shadow-md transition-all ${
      isOpen ? "w-20 h-20" : "w-12 h-12"
    }`}
  />
  {isOpen && (
    <>
      <h2 className="mt-2 text-lg font-semibold">{profile.fullName}</h2>
      <p className="text-sm text-indigo-300">{profile.role}</p>
    </>
  )}
</Link>


      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-2 px-3 py-6">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              to={item.path}
              className="flex items-center gap-4 p-3 rounded-md hover:bg-indigo-700 transition-all group"
            >
              <Icon className="w-5 h-5" />
              {isOpen && (
                <span className="text-md font-medium">{item.name}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 pb-6">
        <button
          href="#"
          onClick={handleLogout}

          className="flex items-center gap-4 p-3 rounded-md hover:bg-red-600 transition-all"
        >

          <LogOut className="w-5 h-5" />

          {isOpen && <span className="text-md font-medium" >Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
