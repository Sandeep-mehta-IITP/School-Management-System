"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Users,
  Settings,
  Eye,
  Edit,
  Plus,
  Search,
  Filter,
  Check,
  X,
} from "lucide-react";
import Card from "../ui/Card";
import MetricCard from "../ui/MetricCard";

const PrincipalPermissions: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState("teacher");
  const [showCreateRole, setShowCreateRole] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const roles = [
    {
      id: "teacher",
      name: "Teacher",
      description: "Teaching staff with classroom management access",
      userCount: 25,
      permissions: {
        "Student Management": [
          "view_students",
          "mark_attendance",
          "view_grades",
        ],
        "Class Management": [
          "manage_classes",
          "create_assignments",
          "grade_assignments",
        ],
        Communication: ["send_announcements", "message_parents"],
        Reports: ["view_class_reports", "generate_attendance_reports"],
      },
    },
    {
      id: "admin",
      name: "Administrator",
      description: "System administrators with full access",
      userCount: 3,
      permissions: {
        "User Management": [
          "create_users",
          "edit_users",
          "delete_users",
          "manage_roles",
        ],
        "System Settings": [
          "system_config",
          "backup_data",
          "security_settings",
        ],
        Reports: ["all_reports", "system_analytics", "audit_logs"],
        Communication: ["system_announcements", "bulk_messaging"],
      },
    },
    {
      id: "librarian",
      name: "Librarian",
      description: "Library staff with book and resource management",
      userCount: 2,
      permissions: {
        "Library Management": ["manage_books", "issue_books", "track_returns"],
        "Student Access": ["view_student_records", "fine_management"],
        Reports: ["library_reports", "book_analytics"],
      },
    },
  ];

  const allPermissions = [
    {
      category: "Student Management",
      permissions: [
        {
          id: "view_students",
          name: "View Students",
          description: "View student profiles and information",
        },
        {
          id: "edit_students",
          name: "Edit Students",
          description: "Modify student information",
        },
        {
          id: "mark_attendance",
          name: "Mark Attendance",
          description: "Record student attendance",
        },
        {
          id: "view_grades",
          name: "View Grades",
          description: "Access student grades and results",
        },
      ],
    },
    {
      category: "Class Management",
      permissions: [
        {
          id: "manage_classes",
          name: "Manage Classes",
          description: "Create and modify class schedules",
        },
        {
          id: "create_assignments",
          name: "Create Assignments",
          description: "Create and assign homework",
        },
        {
          id: "grade_assignments",
          name: "Grade Assignments",
          description: "Evaluate and grade student work",
        },
      ],
    },
    {
      category: "Communication",
      permissions: [
        {
          id: "send_announcements",
          name: "Send Announcements",
          description: "Send notices to students/parents",
        },
        {
          id: "message_parents",
          name: "Message Parents",
          description: "Direct communication with parents",
        },
        {
          id: "system_announcements",
          name: "System Announcements",
          description: "School-wide announcements",
        },
      ],
    },
    {
      category: "Reports",
      permissions: [
        {
          id: "view_class_reports",
          name: "Class Reports",
          description: "Generate class performance reports",
        },
        {
          id: "all_reports",
          name: "All Reports",
          description: "Access to all system reports",
        },
        {
          id: "system_analytics",
          name: "System Analytics",
          description: "View system usage analytics",
        },
      ],
    },
  ];

  const selectedRoleData = roles.find((role) => role.id === selectedRole);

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
          Role & Permissions
        </h1>
        <p className="text-gray-600 text-sm sm:text-base">
          Manage user roles and their system permissions
        </p>
      </motion.div>

      {/* Permission Metrics */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6"
      >
        <MetricCard
          title="Total Roles"
          value={roles.length}
          icon={Shield}
          color="purple"
        />
        <MetricCard
          title="Active Users"
          value={roles.reduce((sum, role) => sum + role.userCount, 0)}
          icon={Users}
          color="blue"
        />
        <MetricCard
          title="Permissions"
          value={allPermissions.reduce(
            (sum, cat) => sum + cat.permissions.length,
            0
          )}
          icon={Settings}
          color="green"
        />
        <MetricCard
          title="Custom Roles"
          value="2"
          icon={Shield}
          color="yellow"
        />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Roles List */}
        <motion.div variants={itemVariants}>
          <Card
            title="System Roles"
            action={
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowCreateRole(true)}
                className="flex items-center space-x-2 px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Add Role</span>
              </motion.button>
            }
          >
            <div className="space-y-3">
              {roles.map((role, index) => (
                <motion.div
                  key={role.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedRole(role.id)}
                  className={`p-3 sm:p-4 rounded-lg cursor-pointer transition-all duration-300 ${
                    selectedRole === role.id
                      ? "bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg"
                      : "bg-gray-50 hover:bg-gray-100 hover:shadow-md"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-sm sm:text-base">
                      {role.name}
                    </h4>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        selectedRole === role.id
                          ? "bg-white/20 text-white"
                          : "bg-purple-100 text-purple-800"
                      }`}
                    >
                      {role.userCount} users
                    </span>
                  </div>
                  <p
                    className={`text-xs sm:text-sm line-clamp-2 ${
                      selectedRole === role.id
                        ? "text-purple-100"
                        : "text-gray-600"
                    }`}
                  >
                    {role.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Role Permissions */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card
            title={`${selectedRoleData?.name} Permissions`}
            subtitle={`Manage permissions for ${selectedRoleData?.name} role`}
            action={
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
              >
                <Edit className="w-4 h-4" />
                <span className="hidden sm:inline">Edit</span>
              </motion.button>
            }
          >
            <div className="space-y-4 sm:space-y-6">
              {selectedRoleData &&
                Object.entries(selectedRoleData.permissions).map(
                  ([category, permissions], index) => (
                    <motion.div
                      key={category}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="border border-gray-200 rounded-lg p-3 sm:p-4"
                    >
                      <h4 className="font-semibold text-gray-800 mb-3 text-sm sm:text-base">
                        {category}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                        {permissions.map((permission) => (
                          <div
                            key={permission}
                            className="flex items-center space-x-3 p-2 bg-green-50 rounded-lg"
                          >
                            <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                              <Check className="w-3 h-3 text-white" />
                            </div>
                            <span className="text-sm text-gray-700 truncate">
                              {permission
                                .replace("_", " ")
                                .replace(/\b\w/g, (l) => l.toUpperCase())}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )
                )}
            </div>
          </Card>
        </motion.div>
      </div>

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
              className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="p-4 sm:p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-800">
                    Create New Role
                  </h3>
                  <button
                    onClick={() => setShowCreateRole(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
              </div>

              <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Role Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Enter role name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Role Level
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                      <option>Basic</option>
                      <option>Intermediate</option>
                      <option>Advanced</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Describe the role and its responsibilities"
                  ></textarea>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-4">
                    Assign Permissions
                  </h4>
                  <div className="space-y-4">
                    {allPermissions.map((category) => (
                      <div
                        key={category.category}
                        className="border border-gray-200 rounded-lg p-3 sm:p-4"
                      >
                        <h5 className="font-medium text-gray-800 mb-3 text-sm sm:text-base">
                          {category.category}
                        </h5>
                        <div className="space-y-2">
                          {category.permissions.map((permission) => (
                            <label
                              key={permission.id}
                              className="flex items-start space-x-3 cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                className="mt-1 w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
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
                  className="w-full sm:w-auto px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Create Role
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default PrincipalPermissions;
