"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Download,
  Calendar,
  BarChart3,
  Users,
  TrendingUp,
  Filter,
  Eye,
  Plus,
  Settings,
} from "lucide-react";
import Card from "../ui/Card";
import MetricCard from "../ui/MetricCard";
import { reports, schoolStats, financialData } from "../../data/dummyData";

const AdminReports: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedPeriod, setSelectedPeriod] = useState("monthly");
  const [showGenerateForm, setShowGenerateForm] = useState(false);

  const reportCategories = [
    { key: "all", label: "All Reports", count: reports.length },
    {
      key: "academic",
      label: "Academic",
      count: reports.filter((r) => r.type === "academic").length,
    },
    {
      key: "financial",
      label: "Financial",
      count: reports.filter((r) => r.type === "financial").length,
    },
    {
      key: "attendance",
      label: "Attendance",
      count: reports.filter((r) => r.type === "attendance").length,
    },
    {
      key: "performance",
      label: "Performance",
      count: reports.filter((r) => r.type === "performance").length,
    },
  ];

  const filteredReports =
    activeCategory === "all"
      ? reports
      : reports.filter((report) => report.type === activeCategory);

  const getTypeColor = (type: string) => {
    switch (type) {
      case "academic":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "attendance":
        return "bg-green-100 text-green-800 border-green-200";
      case "financial":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "performance":
        return "bg-purple-100 text-purple-800 border-purple-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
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
          System Reports
        </h1>
        <p className="text-gray-600">
          Generate and manage comprehensive system reports
        </p>
      </motion.div>

      {/* Report Metrics */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        <MetricCard
          title="Total Reports"
          value={reports.length}
          icon={FileText}
          color="red"
        />
        <MetricCard
          title="This Month"
          value={
            reports.filter(
              (r) =>
                new Date(r.generatedDate).getMonth() === new Date().getMonth()
            ).length
          }
          icon={Calendar}
          color="blue"
        />
        <MetricCard
          title="Auto Generated"
          value={Math.floor(reports.length * 0.6)}
          icon={Settings}
          color="green"
        />
        <MetricCard
          title="Downloaded"
          value={Math.floor(reports.length * 0.8)}
          icon={Download}
          color="purple"
        />
      </motion.div>

      {/* Quick Analytics Dashboard */}
      <motion.div variants={itemVariants}>
        <Card
          title="System Analytics Overview"
          subtitle="Key performance indicators"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div
              whileHover={{ scale: 1.05, rotate: 1 }}
              className="p-6 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl border border-blue-200"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-blue-600">Active Users</p>
                  <p className="text-2xl font-bold text-blue-800">
                    {schoolStats.totalStudents + schoolStats.totalTeachers}
                  </p>
                  <p className="text-xs text-blue-500">+12% from last month</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, rotate: -1 }}
              className="p-6 bg-gradient-to-br from-green-50 to-emerald-100 rounded-xl border border-green-200"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-green-600">System Usage</p>
                  <p className="text-2xl font-bold text-green-800">94%</p>
                  <p className="text-xs text-green-500">+5% from last week</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, rotate: 1 }}
              className="p-6 bg-gradient-to-br from-yellow-50 to-orange-100 rounded-xl border border-yellow-200"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-yellow-600">Revenue</p>
                  <p className="text-2xl font-bold text-yellow-800">
                    ${financialData.monthlyRevenue[0].amount.toLocaleString()}
                  </p>
                  <p className="text-xs text-yellow-500">+8% from last month</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, rotate: -1 }}
              className="p-6 bg-gradient-to-br from-purple-50 to-indigo-100 rounded-xl border border-purple-200"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-purple-600">Data Storage</p>
                  <p className="text-2xl font-bold text-purple-800">2.4TB</p>
                  <p className="text-xs text-purple-500">78% capacity used</p>
                </div>
              </div>
            </motion.div>
          </div>
        </Card>
      </motion.div>

      {/* Category Filter */}
      <motion.div variants={itemVariants}>
        <Card>
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex flex-wrap items-center gap-2">
              {reportCategories.map((category) => (
                <motion.button
                  key={category.key}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveCategory(category.key)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeCategory === category.key
                      ? "bg-red-600 text-white shadow-lg"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <span>{category.label}</span>
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      activeCategory === category.key
                        ? "bg-white/20 text-white"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {category.count}
                  </span>
                </motion.button>
              ))}
            </div>

            <div className="flex items-center space-x-3">
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="yearly">Yearly</option>
              </select>

              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowGenerateForm(true)}
                className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all duration-300"
              >
                <Plus className="w-4 h-4" />
                <span>Generate Report</span>
              </motion.button>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Reports List */}
      <motion.div variants={itemVariants} className="space-y-4">
        <AnimatePresence>
          {filteredReports.map((report, index) => (
            <motion.div
              key={report.id}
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
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-600 rounded-lg flex items-center justify-center"
                    >
                      <FileText className="w-6 h-6 text-white" />
                    </motion.div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        {report.title}
                      </h3>
                      <div className="flex items-center space-x-4 mt-1">
                        <div className="flex items-center text-sm text-gray-600">
                          <Calendar className="w-4 h-4 mr-1" />
                          {new Date(report.generatedDate).toLocaleDateString()}
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Users className="w-4 h-4 mr-1" />
                          Generated by {report.generatedBy}
                        </div>
                        <span className="text-sm text-gray-500">
                          {report.size}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium border ${getTypeColor(
                        report.type
                      )}`}
                    >
                      {report.type.charAt(0).toUpperCase() +
                        report.type.slice(1)}
                    </span>

                    <div className="flex items-center space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.9 }}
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
                        <Download className="w-4 h-4" />
                        <span>Download</span>
                      </motion.button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Report Templates */}
      <motion.div variants={itemVariants}>
        <Card
          title="Report Templates"
          subtitle="Quick generate reports using pre-built templates"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "System Usage Report",
                description:
                  "Comprehensive system usage and performance metrics",
                icon: BarChart3,
                color: "from-blue-500 to-indigo-600",
                type: "system",
              },
              {
                title: "User Activity Report",
                description: "Detailed user engagement and activity analysis",
                icon: Users,
                color: "from-green-500 to-emerald-600",
                type: "activity",
              },
              {
                title: "Financial Summary",
                description: "Revenue, expenses and financial performance",
                icon: TrendingUp,
                color: "from-yellow-500 to-orange-600",
                type: "financial",
              },
              {
                title: "Security Audit",
                description: "System security and access control analysis",
                icon: FileText,
                color: "from-red-500 to-pink-600",
                type: "security",
              },
              {
                title: "Data Backup Report",
                description: "Backup status and data integrity verification",
                icon: Settings,
                color: "from-purple-500 to-indigo-600",
                type: "backup",
              },
              {
                title: "Performance Analytics",
                description: "System performance and optimization insights",
                icon: TrendingUp,
                color: "from-teal-500 to-cyan-600",
                type: "performance",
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
                    Generate Report
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Generate Report Form */}
      <AnimatePresence>
        {showGenerateForm && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <Card title="Generate Custom Report">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Report Title
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                      placeholder="Enter report title"
                    />
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Report Type
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300">
                      <option value="academic">Academic</option>
                      <option value="financial">Financial</option>
                      <option value="attendance">Attendance</option>
                      <option value="performance">Performance</option>
                      <option value="system">System</option>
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
                      Date Range
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300">
                      <option value="last7days">Last 7 Days</option>
                      <option value="last30days">Last 30 Days</option>
                      <option value="last3months">Last 3 Months</option>
                      <option value="last6months">Last 6 Months</option>
                      <option value="lastyear">Last Year</option>
                      <option value="custom">Custom Range</option>
                    </select>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Format
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300">
                      <option value="pdf">PDF</option>
                      <option value="excel">Excel</option>
                      <option value="csv">CSV</option>
                      <option value="html">HTML</option>
                    </select>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Schedule
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300">
                      <option value="now">Generate Now</option>
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="monthly">Monthly</option>
                    </select>
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                    placeholder="Enter report description and requirements..."
                  ></textarea>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="flex items-center justify-end space-x-4"
                >
                  <button
                    type="button"
                    onClick={() => setShowGenerateForm(false)}
                    className="px-6 py-3 text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="px-8 py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all duration-300"
                  >
                    Generate Report
                  </motion.button>
                </motion.div>
              </form>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AdminReports;
