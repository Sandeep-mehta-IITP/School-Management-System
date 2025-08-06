"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  Plus,
  Calendar,
  Users,
  Edit,
  Trash2,
  Send,
  Eye,
  Filter,
  Megaphone,
  AlertCircle,
} from "lucide-react";
import Card from "../ui/Card";
import MetricCard from "../ui/MetricCard";
import { announcements } from "../../data/dummyData";

const AdminAnnouncements: React.FC = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [filter, setFilter] = useState("all");
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<any>(null);

  const filteredAnnouncements = announcements.filter((announcement) => {
    if (filter === "all") return true;
    return announcement.priority === filter || announcement.type === filter;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-600 bg-red-100 border-red-200";
      case "medium":
        return "text-yellow-600 bg-yellow-100 border-yellow-200";
      case "low":
        return "text-green-600 bg-green-100 border-green-200";
      default:
        return "text-blue-600 bg-blue-100 border-blue-200";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "exam":
        return AlertCircle;
      case "event":
        return Calendar;
      case "holiday":
        return Calendar;
      case "meeting":
        return Users;
      default:
        return Bell;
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
      className="space-y-6"
    >
      <motion.div variants={itemVariants} className="text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          System Announcements
        </h1>
        <p className="text-gray-600">
          Manage system-wide announcements and notifications
        </p>
      </motion.div>

      {/* Announcement Metrics */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        <MetricCard
          title="Total Announcements"
          value={announcements.length}
          icon={Bell}
          color="red"
        />
        <MetricCard
          title="Active Today"
          value={
            announcements.filter(
              (a) =>
                new Date(a.date).toDateString() === new Date().toDateString()
            ).length
          }
          icon={Megaphone}
          color="blue"
        />
        <MetricCard
          title="High Priority"
          value={announcements.filter((a) => a.priority === "high").length}
          icon={AlertCircle}
          color="yellow"
        />
        <MetricCard
          title="This Month"
          value={
            announcements.filter(
              (a) => new Date(a.date).getMonth() === new Date().getMonth()
            ).length
          }
          icon={Calendar}
          color="green"
        />
      </motion.div>

      {/* Action Bar */}
      <motion.div variants={itemVariants}>
        <Card>
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
                {[
                  { key: "all", label: "All Announcements" },
                  { key: "high", label: "High Priority" },
                  { key: "exam", label: "Exams" },
                  { key: "event", label: "Events" },
                  { key: "meeting", label: "Meetings" },
                ].map((tab) => (
                  <motion.button
                    key={tab.key}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setFilter(tab.key)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      filter === tab.key
                        ? "bg-white text-red-600 shadow-sm"
                        : "text-gray-600 hover:text-gray-800"
                    }`}
                  >
                    {tab.label}
                  </motion.button>
                ))}
              </div>
            </div>

            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowCreateForm(true)}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all duration-300"
            >
              <Plus className="w-4 h-4" />
              <span>Create Announcement</span>
            </motion.button>
          </div>
        </Card>
      </motion.div>

      {/* Create Announcement Form */}
      <AnimatePresence>
        {showCreateForm && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <Card title="Create System Announcement">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Announcement Title
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                      placeholder="Enter announcement title"
                    />
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Type
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300">
                      <option value="general">General</option>
                      <option value="exam">Exam</option>
                      <option value="event">Event</option>
                      <option value="holiday">Holiday</option>
                      <option value="meeting">Meeting</option>
                      <option value="maintenance">Maintenance</option>
                    </select>
                  </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Priority Level
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300">
                      <option value="low">Low Priority</option>
                      <option value="medium">Medium Priority</option>
                      <option value="high">High Priority</option>
                    </select>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Target Audience
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300">
                      <option value="all">All Users</option>
                      <option value="students">Students Only</option>
                      <option value="teachers">Teachers Only</option>
                      <option value="parents">Parents Only</option>
                      <option value="staff">Staff Only</option>
                    </select>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Publish Date
                    </label>
                    <input
                      type="datetime-local"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                    />
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Announcement Content
                  </label>
                  <textarea
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                    placeholder="Enter detailed announcement content..."
                  ></textarea>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="flex items-center space-x-4"
                >
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      className="rounded border-gray-300 text-red-600 focus:ring-red-500"
                    />
                    <span className="text-sm text-gray-700">
                      Send email notifications
                    </span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      className="rounded border-gray-300 text-red-600 focus:ring-red-500"
                    />
                    <span className="text-sm text-gray-700">
                      Send SMS notifications
                    </span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      className="rounded border-gray-300 text-red-600 focus:ring-red-500"
                    />
                    <span className="text-sm text-gray-700">
                      Pin to dashboard
                    </span>
                  </label>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="flex items-center justify-end space-x-4"
                >
                  <button
                    type="button"
                    onClick={() => setShowCreateForm(false)}
                    className="px-6 py-3 text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="flex items-center space-x-2 px-8 py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all duration-300"
                  >
                    <Send className="w-4 h-4" />
                    <span>Publish Announcement</span>
                  </motion.button>
                </motion.div>
              </form>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Announcements List */}
      <motion.div variants={itemVariants} className="space-y-4">
        <AnimatePresence>
          {filteredAnnouncements.map((announcement, index) => {
            const TypeIcon = getTypeIcon(announcement.type);
            return (
              <motion.div
                key={announcement.id}
                initial={{ opacity: 0, x: -20, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, scale: 0.95 }}
                transition={{
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100,
                }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                  transition: { duration: 0.2 },
                }}
              >
                <Card>
                  <div
                    className={`border-l-4 pl-6 ${
                      announcement.priority === "high"
                        ? "border-red-500"
                        : announcement.priority === "medium"
                        ? "border-yellow-500"
                        : "border-green-500"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-4">
                          <motion.div
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.5 }}
                            className={`p-3 rounded-lg ${getPriorityColor(
                              announcement.priority
                            )}`}
                          >
                            <TypeIcon className="w-6 h-6" />
                          </motion.div>
                          <div>
                            <h3 className="text-xl font-semibold text-gray-800">
                              {announcement.title}
                            </h3>
                            <div className="flex items-center space-x-4 mt-2">
                              <div className="flex items-center text-sm text-gray-600">
                                <Calendar className="w-4 h-4 mr-1" />
                                {new Date(
                                  announcement.date
                                ).toLocaleDateString()}
                              </div>
                              <div className="flex items-center text-sm text-gray-600">
                                <Users className="w-4 h-4 mr-1" />
                                {announcement.targetAudience}
                              </div>
                              <span className="text-sm text-gray-500">
                                by {announcement.author}
                              </span>
                            </div>
                          </div>
                        </div>

                        <p className="text-gray-700 leading-relaxed mb-4">
                          {announcement.content}
                        </p>

                        <div className="flex items-center space-x-4">
                          <span
                            className={`px-4 py-2 rounded-full text-sm font-medium border ${getPriorityColor(
                              announcement.priority
                            )}`}
                          >
                            {announcement.priority} priority
                          </span>
                          <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                            {announcement.type}
                          </span>
                          <span className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
                            {announcement.targetAudience}
                          </span>
                        </div>
                      </div>

                      <div className="ml-6 flex flex-col space-y-3">
                        <motion.button
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => setSelectedAnnouncement(announcement)}
                          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                          <span>View</span>
                        </motion.button>

                        <motion.button
                          whileHover={{ scale: 1.1, rotate: -5 }}
                          whileTap={{ scale: 0.9 }}
                          className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                          <span>Edit</span>
                        </motion.button>

                        <motion.button
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          whileTap={{ scale: 0.9 }}
                          className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>Delete</span>
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Announcement Templates */}
      <motion.div variants={itemVariants}>
        <Card
          title="Quick Templates"
          subtitle="Use pre-built templates for common announcements"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Exam Schedule",
                description: "Announce upcoming examinations",
                icon: AlertCircle,
                color: "from-red-500 to-pink-600",
                type: "exam",
              },
              {
                title: "Holiday Notice",
                description: "Inform about school holidays",
                icon: Calendar,
                color: "from-green-500 to-emerald-600",
                type: "holiday",
              },
              {
                title: "Event Announcement",
                description: "Promote school events and activities",
                icon: Megaphone,
                color: "from-blue-500 to-indigo-600",
                type: "event",
              },
              {
                title: "System Maintenance",
                description: "Notify about system downtime",
                icon: Bell,
                color: "from-yellow-500 to-orange-600",
                type: "maintenance",
              },
            ].map((template, index) => (
              <motion.div
                key={template.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                  transition: { duration: 0.3 },
                }}
                className="p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200 cursor-pointer hover:border-red-300 transition-all duration-300"
              >
                <div className="text-center">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    className={`w-16 h-16 bg-gradient-to-br ${template.color} rounded-xl flex items-center justify-center mx-auto mb-4`}
                  >
                    <template.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {template.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    {template.description}
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-white text-red-600 rounded-lg border border-red-200 hover:bg-red-50 transition-colors"
                  >
                    Use Template
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default AdminAnnouncements;
