"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import {
  Home,
  User,
  Calendar,
  CheckSquare,
  FileText,
  BarChart3,
  Bell,
  Download,
  Users,
  BookOpen,
  ClipboardList,
  TrendingUp,
  MessageSquare,
  UserCheck,
  Building,
  Settings,
  Shield,
  Clock,
  X,
  GraduationCap,
  LogOut,
  ChevronDown,
} from "lucide-react";

interface SidebarProps {
  onClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onClose }) => {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [expandedSections, setExpandedSections] = useState<string[]>(["main"]);

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section]
    );
  };

  const getMenuSections = () => {
    switch (user?.role) {
      case "student":
        return [
          {
            id: "main",
            title: "Main",
            items: [
              { name: "Dashboard", href: "/student", icon: Home },
              { name: "Profile", href: "/student/profile", icon: User },
            ],
          },
          {
            id: "academic",
            title: "Academic",
            items: [
              { name: "Timetable", href: "/student/timetable", icon: Calendar },
              {
                name: "Attendance",
                href: "/student/attendance",
                icon: CheckSquare,
              },
              {
                name: "Assignments",
                href: "/student/assignments",
                icon: FileText,
              },
              { name: "Results", href: "/student/results", icon: BarChart3 },
            ],
          },
          {
            id: "resources",
            title: "Resources",
            items: [
              {
                name: "Announcements",
                href: "/student/announcements",
                icon: Bell,
              },
              { name: "Downloads", href: "/student/downloads", icon: Download },
            ],
          },
        ];
      case "teacher":
        return [
          {
            id: "main",
            title: "Main",
            items: [
              { name: "Dashboard", href: "/teacher", icon: Home },
              { name: "Profile", href: "/teacher/profile", icon: User },
            ],
          },
          {
            id: "teaching",
            title: "Teaching",
            items: [
              { name: "Classes", href: "/teacher/classes", icon: BookOpen },
              {
                name: "Attendance",
                href: "/teacher/attendance",
                icon: CheckSquare,
              },
              {
                name: "Assignments",
                href: "/teacher/assignments",
                icon: ClipboardList,
              },
              {
                name: "Performance",
                href: "/teacher/performance",
                icon: TrendingUp,
              },
            ],
          },
          {
            id: "communication",
            title: "Communication",
            items: [
              {
                name: "Announcements",
                href: "/teacher/announcements",
                icon: MessageSquare,
              },
              { name: "Leaves", href: "/teacher/leaves", icon: Calendar },
            ],
          },
        ];
      case "principal":
        return [
          {
            id: "main",
            title: "Main",
            items: [
              { name: "Dashboard", href: "/principal", icon: Home },
              { name: "Profile", href: "/principal/profile", icon: User },
              {
                name: "Overview",
                href: "/principal/overview",
                icon: BarChart3,
              },
            ],
          },
          {
            id: "management",
            title: "Management",
            items: [
              { name: "Staff", href: "/principal/staff", icon: Users },
              {
                name: "Reports",
                href: "/principal/reports",
                icon: ClipboardList,
              },
              { name: "Events", href: "/principal/events", icon: Calendar },
            ],
          },
          {
            id: "communication",
            title: "Communication",
            items: [
              {
                name: "Circulars",
                href: "/principal/circulars",
                icon: FileText,
              },
              {
                name: "Permissions",
                href: "/principal/permissions",
                icon: Shield,
              },
            ],
          },
        ];
      case "admin":
        return [
          {
            id: "main",
            title: "Main",
            items: [{ name: "Dashboard", href: "/admin", icon: Home }],
          },
          {
            id: "system",
            title: "System Management",
            items: [
              { name: "Users", href: "/admin/users", icon: Users },
              { name: "Roles", href: "/admin/roles", icon: UserCheck },
              { name: "Structure", href: "/admin/structure", icon: Building },
              { name: "Settings", href: "/admin/settings", icon: Settings },
            ],
          },
          {
            id: "operations",
            title: "Operations",
            items: [
              { name: "Timetable", href: "/admin/timetable", icon: Clock },
              { name: "Reports", href: "/admin/reports", icon: BarChart3 },
              {
                name: "Announcements",
                href: "/admin/announcements",
                icon: Bell,
              },
            ],
          },
        ];
      default:
        return [];
    }
  };

  const menuSections = getMenuSections();

  const getRoleColor = () => {
    switch (user?.role) {
      case "student":
        return "from-blue-500 to-indigo-600";
      case "teacher":
        return "from-green-500 to-emerald-600";
      case "principal":
        return "from-purple-500 to-indigo-600";
      case "admin":
        return "from-red-500 to-pink-600";
      default:
        return "from-gray-500 to-gray-600";
    }
  };

  return (
    <motion.div
      initial={{ x: -320 }}
      animate={{ x: 0 }}
      className="flex h-full flex-col bg-white shadow-xl border-r border-gray-200"
    >
      {/* Header */}
      <div className={`bg-gradient-to-r ${getRoleColor()} px-6 py-6`}>
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center space-x-3"
          >
            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">EduManage</h1>
              <p className="text-sm text-white/80 capitalize">
                {user?.role} Portal
              </p>
            </div>
          </motion.div>
          {onClose && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="lg:hidden p-2 text-white/80 hover:text-white hover:bg-white/20 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </motion.button>
          )}
        </div>
      </div>

      {/* User Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="px-6 py-4 border-b border-gray-200"
      >
        <div className="flex items-center space-x-3">
          <div className="relative">
            <img
              className="h-12 w-12 rounded-full border-2 border-gray-200"
              src={user?.avatar || "/placeholder.svg?height=48&width=48"}
              alt={user?.name}
            />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900 truncate">
              {user?.name}
            </p>
            <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
            {user?.class && (
              <p className="text-xs text-gray-400">
                {user.class} - {user.section}
              </p>
            )}
          </div>
        </div>
      </motion.div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
        {menuSections.map((section, sectionIndex) => (
          <motion.div
            key={section.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + sectionIndex * 0.1 }}
          >
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider hover:text-gray-700 transition-colors"
            >
              <span>{section.title}</span>
              <motion.div
                animate={{
                  rotate: expandedSections.includes(section.id) ? 180 : 0,
                }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="w-4 h-4" />
              </motion.div>
            </button>

            <AnimatePresence>
              {expandedSections.includes(section.id) && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-1 mt-2"
                >
                  {section.items.map((item, itemIndex) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;

                    return (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: itemIndex * 0.05 }}
                      >
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className={`group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                            isActive
                              ? `bg-gradient-to-r ${getRoleColor()} text-white shadow-lg`
                              : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                          }`}
                        >
                          <Icon
                            className={`mr-3 h-5 w-5 transition-colors ${
                              isActive
                                ? "text-white"
                                : "text-gray-400 group-hover:text-gray-500"
                            }`}
                          />
                          <span className="truncate">{item.name}</span>
                          {isActive && (
                            <motion.div
                              layoutId="activeIndicator"
                              className="ml-auto w-2 h-2 bg-white rounded-full"
                            />
                          )}
                        </Link>
                      </motion.div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </nav>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="p-4 border-t border-gray-200"
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={logout}
          className="w-full flex items-center px-3 py-2.5 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 transition-colors"
        >
          <LogOut className="mr-3 h-5 w-5" />
          <span>Logout</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default Sidebar;
