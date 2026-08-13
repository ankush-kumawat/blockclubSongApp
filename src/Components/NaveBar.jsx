import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router";
import {
  Home,
  Heart,
  LayoutDashboard,
  LogOut,
  User,
  Disc,
} from "lucide-react";
import { authContextData } from "../context/AuthContext";

const NaveBar = () => {
  const { user, logoutUser } = useContext(authContextData);
  const navigate = useNavigate();

  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/favroutie", label: "Favorites", icon: Heart },
    ...(user?.role === "artist"
      ? [
          {
            path: "/artistdashboard",
            label: "Dashboard",
            icon: LayoutDashboard,
          },
        ]
      : []),
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-3xl bg-[#030305]/90 border-b border-amber-500/20 px-4 sm:px-8 py-3.5 flex items-center justify-between transition-all shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
      
      <div
        onClick={() => navigate("/")}
        className="flex items-center gap-2.5 cursor-pointer group bg-transparent"
      >
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-400 to-rose-600 p-0.5 shadow-lg shadow-amber-500/30 group-hover:scale-105 transition-transform">
          <div className="w-full h-full bg-black rounded-[14px] flex items-center justify-center">
            <Disc className="w-5 h-5 text-amber-400 animate-spin" style={{ animationDuration: "10s" }} />
          </div>
        </div>
        <span className="text-xl font-black tracking-wider text-white">
          BLOCK<span className="text-amber-400">CLUB</span>
        </span>
      </div>

      <nav className="flex items-center gap-1.5 sm:gap-3 bg-[#0b0c10]/80 p-1.5 rounded-full border border-amber-500/20 backdrop-blur-xl shadow-inner">
        {navItems.map((item) => {
          const Icon = item.icon; 

          return (
            <NavLink
              key={item.path} 
              to={item.path} 
              className={({ isActive }) =>
                `flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? "bg-amber-400 text-black border border-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                    : "text-white/60 hover:text-amber-300 hover:bg-[#12141c]"
                }`
              }
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="flex items-center gap-3">
        {user ? (
          <div className="flex items-center gap-2.5 bg-[#0b0c10]/80 border border-amber-500/20 rounded-full p-1 pl-1.5 pr-3 shadow-inner">
            <div className="w-7 h-7 rounded-full bg-gradient-to-r from-amber-400 to-rose-600 flex items-center justify-center font-black text-[11px] text-black shadow-md">
              {user?.name ? (
                user.name.charAt(0).toUpperCase()
              ) : (
                <User className="w-3.5 h-3.5" />
              )}
            </div>
            <div className="text-left hidden md:block">
              <p className="text-xs font-bold text-white leading-none truncate max-w-[100px]">
                {user?.name || "User"}
              </p>
              <p className="text-[9px] text-amber-400 font-mono font-bold uppercase tracking-widest mt-0.5">
                {user?.role || "Listener"}
              </p>
            </div>
            <button
              onClick={() => {
                if (logoutUser) logoutUser();
                navigate("/login");
              }}
              title="Logout"
              className="ml-1 p-1.5 text-white/50 hover:text-rose-500 transition-colors rounded-full hover:bg-rose-500/10 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="px-5 py-2.5 rounded-full bg-amber-400 text-black font-black text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(245,158,11,0.4)] hover:scale-105 transition-all cursor-pointer"
          >
            Login
          </button>
        )}
      </div>
    </header>
  );
};

export default NaveBar;