"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Users,
  Settings,
  Plus,
  Edit,
  Trash2,
  Eye,
  Search,
  Filter,
  Check,
  X,
  Crown,
  UserCheck,
} from "lucide-react";
import Card from "../ui/Card";
import MetricCard from "../ui/MetricCard";

const AdminRoles: React.FC = () => {
  const [activeTab, setActiveTab] = useState("system");
  const [showCreateRole, setShowCreateRole] = useState(false);
  const [selectedRole, setSelectedRole] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const systemRoles = [
    {
      id: "super_admin",
      name: "Super Administrator",
      description: "Complete system access with all permissions",
      userCount: 1,
      type: "system",
      level: "critical",
      permissions: ["all_permissions"],
      createdDate: "2024-01-01",
      isEditable: false,
    },
    {
      id: "principal",
      name: "Principal",
      description: "School management and oversight responsibilities",
      userCount: 1,
      type: "system",
      level: "high",
      permissions: [
        "manage_staff",
        "view_reports",
        "school_settings",
        "approve_leaves",
      ],
      createdDate: "2024-01-01",
      isEditable: true,
    },
    {
      id: "teacher",
      name: "Teacher",
      description: "Teaching staff with classroom management access",
      userCount: 25,
      type: "system",
      level: "medium",
      permissions: [
        "manage_classes",
        "mark_attendance",
        "create_assignments",
        "grade_students",
      ],
      createdDate: "2024-01-01",
      isEditable: true,
    },
    {
      id: "student",
      name: "Student",
      description: "Student access to academic resources and information",
      userCount: 450,
      type: "system",
      level: "basic",
      permissions: [
        "view_assignments",
        "view_grades",
        "view_timetable",
        "download_resources",
      ],
      createdDate: "2024-01-01",
      isEditable: true,
    },
  ];

  const customRoles = [
    {
      id: "librarian",
      name: "Librarian",
      description: "Library management and book inventory control",
      userCount: 2,
      type: "custom",
      level: "medium",
      permissions: [
        "manage_library",
        "issue_books",
        "track_inventory",
        "generate_library_reports",
      ],
      createdDate: "2024-02-15",
      isEditable: true,
    },
    {
      id: "accountant",
      name: "Accountant",
      description: "Financial management and fee collection",
      userCount: 3,
      type: "custom",
      level: "high",
      permissions: [
        "manage_fees",
        "generate_invoices",
        "financial_reports",
        "payment_tracking",
      ],
      createdDate: "2024-02-20",
      isEditable: true,
    },
    {
      id: "counselor",
      name: "Counselor",
      description: "Student counseling and guidance services",
      userCount: 2,
      type: "custom",
      level: "medium",
      permissions: [
        "view_student_records",
        "schedule_sessions",
        "create_reports",
        "parent_communication",
      ],
      createdDate: "2024-03-01",
      isEditable: true,
    },
  ];

  const allPermissions = [
    {
      category: "User Management",
      permissions: [
        {
          id: "create_users",
          name: "Create Users",
          description: "Add new users to the system",
        },
        {
          id: "edit_users",
          name: "Edit Users",
          description: "Modify user information and settings",
        },
        {
          id: "delete_users",
          name: "Delete Users",
          description: "Remove users from the system",
        },
        {
          id: "manage_roles",
          name: "Manage Roles",
          description: "Create and modify user roles",
        },
      ],
    },
    {
      category: "Academic Management",
      permissions: [
        {
          id: "manage_classes",
          name: "Manage Classes",
          description: "Create and organize class schedules",
        },
        {
          id: "mark_attendance",
          name: "Mark Attendance",
          description: "Record student attendance",
        },
        {
          id: "create_assignments",
          name: "Create Assignments",
          description: "Create and assign homework",
        },
        {
          id: "grade_students",
          name: "Grade Students",
          description: "Evaluate and grade student work",
        },
      ],
    },
    {
      category: "System Administration",
      permissions: [
        {
          id: "system_settings",
          name: "System Settings",
          description: "Configure system-wide settings",
        },
        {
          id: "backup_data",
          name: "Backup Data",
          description: "Create and manage data backups",
        },
        {
          id: "security_settings",
          name: "Security Settings",
          description: "Manage security configurations",
        },
        {
          id: "audit_logs",
          name: "Audit Logs",
          description: "View system audit and activity logs",
        },
      ],
    },
    {
      category: "Communication",
      permissions: [
        {
          id: "send_announcements",
          name: "Send Announcements",
          description: "Send notices to users",
        },
        {
          id: "bulk_messaging",
          name: "Bulk Messaging",
          description: "Send messages to multiple users",
        },
        {
          id: "parent_communication",
          name: "Parent Communication",
          description: "Communicate with parents",
        },
      ],
    },
  ];

  const currentRoles = activeTab === "system" ? systemRoles : customRoles;
  const filteredRoles = currentRoles.filter(
    (role) =>
      role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      role.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getLevelColor = (level: string) => {
    switch (level) {
      case "critical":
        return "bg-red-100 text-red-800 border-red-200";
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "basic":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getLevelIcon = (level: string) => {
    switch (level) {
      case "critical":
        return Crown;
      case "high":
        return Shield;
      case "medium":
        return UserCheck;
      case "basic":
        return Users;
      default:
        return Users;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-4 sm:space-y-6"
    >
      <motion.div variants={itemVariants} className="text-center">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
          Role Management
        </h1>
        <p className="text-gray-600 text-sm sm:text-base">
          Manage system and custom roles with granular permissions
        </p>
      </motion.div>

      {/* Role Metrics */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6"
      >
        <MetricCard
          title="System Roles"
          value={systemRoles.length}
          icon={Shield}
          color="blue"
        />
        <MetricCard
          title="Custom Roles"
          value={customRoles.length}
          icon={Settings}
          color="purple"
        />
        <MetricCard
          title="Total Users"
          value={[...systemRoles, ...customRoles].reduce(
            (sum, role) => sum + role.userCount,
            0
          )}
          icon={Users}
          color="green"
        />
        <MetricCard
          title="Permissions"
          value={allPermissions.reduce(
            (sum, cat) => sum + cat.permissions.length,
            0
          )}
          icon={Settings}
          color="yellow"
        />
      </motion.div>

      {/* Search and Filter Bar */}
      <motion.div variants={itemVariants}>
        <Card>
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
              <div className="relative w-full sm:w-auto">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search roles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full sm:w-64 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-full sm:w-auto">
                {[
                  { key: "system", label: "System Roles" },
                  { key: "custom", label: "Custom Roles" },
                ].map((tab) => (
                  <motion.button
                    key={tab.key}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveTab(tab.key)}
                    className={`flex-1 sm:flex-none px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      activeTab === tab.key
                        ? "bg-white text-blue-600 shadow-sm"
                        : "text-gray-600 hover:text-gray-800"
                    }`}
                  >
                    {tab.label}
                  </motion.button>
                ))}
              </div>
            </div>

            {activeTab === "custom" && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowCreateRole(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors w-full sm:w-auto justify-center"
              >
                <Plus className="w-4 h-4" />
                <span>Create Role</span>
              </motion.button>
            )}
          </div>
        </Card>
      </motion.div>

      {/* Roles Grid */}
      <motion.div variants={itemVariants}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <AnimatePresence>
            {filteredRoles.map((role, index) => {
              const LevelIcon = getLevelIcon(role.level);

              return (
                <motion.div
                  key={role.id}
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -20 }}
                  transition={{
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 100,
                  }}
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                    transition: { duration: 0.3 },
                  }}
                >
                  <Card>
                    <div className="space-y-4">
                      {/* Role Header */}
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <motion.div
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                              role.level === "critical"
                                ? "bg-red-500"
                                : role.level === "high"
                                ? "bg-orange-500"
                                : role.level === "medium"
                                ? "bg-yellow-500"
                                : "bg-green-500"
                            }`}
                          >
                            <LevelIcon className="w-6 h-6 text-white" />
                          </motion.div>
                          <div className="min-w-0 flex-1">
                            <h3 className="font-semibold text-gray-800 text-sm sm:text-base truncate">
                              {role.name}
                            </h3>
                            <p className="text-xs sm:text-sm text-gray-600 line-clamp-2">
                              {role.description}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium border ${getLevelColor(
                            role.level
                          )} flex-shrink-0`}
                        >
                          {role.level}
                        </span>
                      </div>

                      {/* Role Stats */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <p className="text-lg sm:text-xl font-bold text-gray-800">
                            {role.userCount}
                          </p>
                          <p className="text-xs text-gray-600">Users</p>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <p className="text-lg sm:text-xl font-bold text-gray-800">
                            {role.permissions.length}
                          </p>
                          <p className="text-xs text-gray-600">Permissions</p>
                        </div>
                      </div>

                      {/* Permissions Preview */}
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 mb-2">
                          Key Permissions
                        </h4>
                        <div className="flex flex-wrap gap-1">
                          {role.permissions.slice(0, 3).map((permission) => (
                            <span
                              key={permission}
                              className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium"
                            >
                              {permission
                                .replace("_", " ")
                                .replace(/\b\w/g, (l) => l.toUpperCase())}
                            </span>
                          ))}
                          {role.permissions.length > 3 && (
                            <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                              +{role.permissions.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                        <div className="flex items-center space-x-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setSelectedRole(role)}
                            className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                          </motion.button>
                          {role.isEditable && (
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                            >
                              <Edit className="w-4 h-4" />
                            </motion.button>
                          )}
                          {role.type === "custom" && (
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </motion.button>
                          )}
                        </div>
                        <span className="text-xs text-gray-500">
                          Created:{" "}
                          {new Date(role.createdDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Create Role Modal */}
      <AnimatePresence>
        {showCreateRole && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowCreateRole(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
            >
              <div className="p-4 sm:p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-800">
                    Create Custom Role
                  </h3>
                  <button
                    onClick={() => setShowCreateRole(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
              </div>

              <div className="p-4 sm:p-6 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Role Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter role name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Access Level
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option value="basic">Basic</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Describe the role and its responsibilities"
                  ></textarea>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-4">
                    Assign Permissions
                  </h4>
                  <div className="space-y-4 max-h-96 overflow-y-auto">
                    {allPermissions.map((category) => (
                      <div
                        key={category.category}
                        className="border border-gray-200 rounded-lg p-4"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <h5 className="font-medium text-gray-800">
                            {category.category}
                          </h5>
                          <button className="text-sm text-blue-600 hover:text-blue-700">
                            Select All
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {category.permissions.map((permission) => (
                            <label
                              key={permission.id}
                              className="flex items-start space-x-3 cursor-pointer p-2 hover:bg-gray-50 rounded-lg"
                            >
                              <input
                                type="checkbox"
                                className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                              />
                              <div className="flex-1 min-w-0">
                                <span className="text-sm font-medium text-gray-700">
                                  {permission.name}
                                </span>
                                <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                                  {permission.description}
                                </p>
                              </div>
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-end space-y-2 sm:space-y-0 sm:space-x-4">
                <button
                  onClick={() => setShowCreateRole(false)}
                  className="w-full sm:w-auto px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Create Role
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Role Details Modal */}
      <AnimatePresence>
        {selectedRole && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedRole(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="p-4 sm:p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        selectedRole.level === "critical"
                          ? "bg-red-500"
                          : selectedRole.level === "high"
                          ? "bg-orange-500"
                          : selectedRole.level === "medium"
                          ? "bg-yellow-500"
                          : "bg-green-500"
                      }`}
                    >
                      {React.createElement(getLevelIcon(selectedRole.level), {
                        className: "w-6 h-6 text-white",
                      })}
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold text-gray-800">
                        {selectedRole.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {selectedRole.description}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedRole(null)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
              </div>

              <div className="p-4 sm:p-6 space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-2xl font-bold text-gray-800">
                      {selectedRole.userCount}
                    </p>
                    <p className="text-sm text-gray-600">Active Users</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-2xl font-bold text-gray-800">
                      {selectedRole.permissions.length}
                    </p>
                    <p className="text-sm text-gray-600">Permissions</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getLevelColor(
                        selectedRole.level
                      )}`}
                    >
                      {selectedRole.level}
                    </span>
                    <p className="text-sm text-gray-600 mt-1">Access Level</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-4">
                    Role Permissions
                  </h4>
                  <div className="space-y-3">
                    {selectedRole.permissions.map((permission: string) => (
                      <div
                        key={permission}
                        className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg"
                      >
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-sm text-gray-700">
                          {permission
                            .replace("_", " ")
                            .replace(/\b\w/g, (l) => l.toUpperCase())}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-600">
                  <div>
                    <span className="font-medium">Role Type:</span>
                    <span className="ml-2 capitalize">{selectedRole.type}</span>
                  </div>
                  <div>
                    <span className="font-medium">Created:</span>
                    <span className="ml-2">
                      {new Date(selectedRole.createdDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div>
                    <span className="font-medium">Editable:</span>
                    <span className="ml-2">
                      {selectedRole.isEditable ? "Yes" : "No"}
                    </span>
                  </div>
                  <div>
                    <span className="font-medium">Status:</span>
                    <span className="ml-2 text-green-600">Active</span>
                  </div>
                </div>
              </div>

              {selectedRole.isEditable && (
                <div className="p-4 sm:p-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-end space-y-2 sm:space-y-0 sm:space-x-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Edit Role
                  </motion.button>
                  {selectedRole.type === "custom" && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full sm:w-auto px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                      Delete Role
                    </motion.button>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AdminRoles;
