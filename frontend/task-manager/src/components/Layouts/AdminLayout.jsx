import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, Outlet } from "react-router-dom";
import {
  FiGrid,
  FiList,
  FiPlusSquare,
  FiUsers,
  FiLogOut,
} from "react-icons/fi";

const menuItems = [
  { label: "Dashboard", to: "/admin/dashboard", icon: FiGrid },
  { label: "Manage Tasks", to: "/admin/tasks", icon: FiList },
  { label: "Create Task", to: "/admin/createtask", icon: FiPlusSquare },
  { label: "Team Members", to: "/admin/team-members", icon: FiUsers },
];

const AdminLayout = () => {
  const [user, setUser] = useState({ name: "Admin User", email: "admin@example.com", role: "Admin" });
  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem("userInfo");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setUser({
          name: parsed.name || "Admin User",
          email: parsed.email || "admin@example.com",
          role: parsed.role === "admin" ? "Admin" : "Member",
        });
      } catch (error) {
        // ignore parse errors
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="flex min-h-screen">
        <aside className="flex w-80 min-w-[320px] flex-col border-r border-slate-200 bg-white px-6 py-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-blue-600 text-white text-2xl font-bold">
              W
            </div>
            <div>
              <p className="text-xl font-semibold text-slate-900">WorkNest</p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm mb-10">
            <div className="mb-4 flex items-center justify-center">
              <img
                src="https://i.pravatar.cc/120?img=47"
                alt="Profile"
                className="h-20 w-20 rounded-full border-4 border-white object-cover shadow-sm"
              />
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-slate-900">{user.name}</p>
              <p className="mt-2 text-[13px] text-slate-500">{user.email}</p>
              <span className="mt-4 inline-flex rounded-full bg-[#EFF6FF] px-3 py-1 text-[11px] font-semibold text-[#2563EB]">
                {user.role}
              </span>
            </div>
          </div>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium transition ${isActive
                      ? "border-l-4 border-blue-500 bg-blue-50 text-blue-700 shadow-sm"
                      : "text-slate-700 hover:bg-slate-100"
                    }`
                  }
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-lg text-slate-700">
                    <Icon />
                  </div>
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
            <div className="mt-6 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-3xl bg-slate-100 px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-200"
              >
                <FiLogOut className="text-lg" />
                Logout
              </button>
            </div>
          </nav>
        </aside>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 xl:px-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
