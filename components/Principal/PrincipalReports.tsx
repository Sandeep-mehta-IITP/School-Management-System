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
} from "lucide-react";
import Card from "../ui/Card";
import MetricCard from "../ui/MetricCard";
import { reports, schoolStats } from "../../data/dummyData";

const PrincipalReports: React.FC = () => {
  const [filter, setFilter] = useState("all");
  const [selectedPeriod, setSelectedPeriod] = useState("monthly");

  const filteredReports = reports.filter((report) => {
    if (filter === "all") return true;
    return report.type === filter;
  });

  const getTypeColor = (type: string) => {
    switch (type) {
      case "academic":
        return "bg-blue-100 text-blue-800";
      case "attendance":
        return "bg-green-100 text-green-800";
      case "financial":
        return "bg-yellow-100 text-yellow-800";
      case "performance":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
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
          School Reports
        </h1>
        <p className="text-gray-600">
          Generate and manage comprehensive school reports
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
          color="purple"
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
          title="Academic Reports"
          value={reports.filter((r) => r.type === "academic").length}
          icon={BarChart3}
          color="green"
        />
        <MetricCard
          title="Performance Reports"
          value={reports.filter((r) => r.type === "performance").length}
          icon={TrendingUp}
          color="yellow"
        />
      </motion.div>

      {/* Quick Stats Dashboard */}
      <motion.div variants={itemVariants}>
        <Card
          title="School Performance Overview"
          subtitle="Key metrics at a glance"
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
                  <p className="text-sm text-blue-600">Total Students</p>
                  <p className="text-2xl font-bold text-blue-800">
                    {schoolStats.totalStudents}
                  </p>
                  <p className="text-xs text-blue-500">+8% from last year</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, rotate: -1 }}
              className="p-6 bg-gradient-to-br from-green-50 to-emerald-100 rounded-xl border border-green-200"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-green-600">Attendance Rate</p>
                  <p className="text-2xl font-bold text-green-800">
                    {schoolStats.averageAttendance}%
                  </p>
                  <p className="text-xs text-green-500">+3% from last month</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, rotate: 1 }}
              className="p-6 bg-gradient-to-br from-purple-50 to-indigo-100 rounded-xl border border-purple-200"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-purple-600">Pass Rate</p>
                  <p className="text-2xl font-bold text-purple-800">
                    {schoolStats.passPercentage}%
                  </p>
                  <p className="text-xs text-purple-500">+2% from last term</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, rotate: -1 }}
              className="p-6 bg-gradient-to-br from-yellow-50 to-orange-100 rounded-xl border border-yellow-200"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-yellow-600">Teachers</p>
                  <p className="text-2xl font-bold text-yellow-800">
                    {schoolStats.totalTeachers}
                  </p>
                  <p className="text-xs text-yellow-500">+5% from last year</p>
                </div>
              </div>
            </motion.div>
          </div>
        </Card>
      </motion.div>

      {/* Filter and Generate Bar */}
      <motion.div variants={itemVariants}>
        <Card>
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
                {[
                  { key: "all", label: "All Reports" },
                  { key: "academic", label: "Academic" },
                  { key: "attendance", label: "Attendance" },
                  { key: "financial", label: "Financial" },
                  { key: "performance", label: "Performance" },
                ].map((tab) => (
                  <motion.button
                    key={tab.key}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setFilter(tab.key)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      filter === tab.key
                        ? "bg-white text-purple-600 shadow-sm"
                        : "text-gray-600 hover:text-gray-800"
                    }`}
                  >
                    {tab.label}
                  </motion.button>
                ))}
              </div>

              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>

            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
              }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg hover:shadow-lg transition-all duration-300"
            >
              <FileText className="w-4 h-4" />
              <span>Generate New Report</span>
            </motion.button>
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
                      className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center"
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
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(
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

      {/* Report Generation Templates */}
      <motion.div variants={itemVariants}>
        <Card
          title="Quick Report Templates"
          subtitle="Generate reports with pre-defined templates"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Monthly Academic Report",
                description: "Comprehensive academic performance analysis",
                icon: BarChart3,
                color: "from-blue-500 to-indigo-600",
              },
              {
                title: "Attendance Summary",
                description: "Student and staff attendance overview",
                icon: Calendar,
                color: "from-green-500 to-emerald-600",
              },
              {
                title: "Financial Statement",
                description: "Revenue, expenses and budget analysis",
                icon: TrendingUp,
                color: "from-yellow-500 to-orange-600",
              },
              {
                title: "Teacher Performance",
                description: "Staff evaluation and performance metrics",
                icon: Users,
                color: "from-purple-500 to-indigo-600",
              },
              {
                title: "Student Progress",
                description: "Individual student progress tracking",
                icon: TrendingUp,
                color: "from-pink-500 to-rose-600",
              },
              {
                title: "Exam Analysis",
                description: "Detailed examination results analysis",
                icon: FileText,
                color: "from-indigo-500 to-purple-600",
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
                className="p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200 cursor-pointer hover:border-purple-300 transition-all duration-300"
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
                    className="px-4 py-2 bg-white text-purple-600 rounded-lg border border-purple-200 hover:bg-purple-50 transition-colors"
                  >
                    Generate Report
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

export default PrincipalReports;
