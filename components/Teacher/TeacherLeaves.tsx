"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Plus,
  Clock,
  CheckCircle,
  XCircle,
  FileText,
} from "lucide-react";
import Card from "../ui/Card";
import MetricCard from "../ui/MetricCard";
import { leaves } from "../../data/dummyData";

const TeacherLeaves: React.FC = () => {
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [filter, setFilter] = useState("all");

  const myLeaves = leaves.filter((leave) => leave.teacherId === 1); // Current teacher's leaves

  const filteredLeaves = myLeaves.filter((leave) => {
    if (filter === "all") return true;
    return leave.status === filter;
  });

  const totalLeaves = myLeaves.length;
  const approvedLeaves = myLeaves.filter((l) => l.status === "approved").length;
  const pendingLeaves = myLeaves.filter((l) => l.status === "pending").length;
  const totalDays = myLeaves.reduce((sum, leave) => sum + leave.days, 0);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "text-green-600 bg-green-100";
      case "pending":
        return "text-yellow-600 bg-yellow-100";
      case "rejected":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "sick":
        return "bg-red-100 text-red-800";
      case "personal":
        return "bg-blue-100 text-blue-800";
      case "emergency":
        return "bg-orange-100 text-orange-800";
      case "vacation":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Leave Management
        </h1>
        <p className="text-gray-600">
          Apply for leaves and track your leave history
        </p>
      </motion.div>

      {/* Leave Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        <MetricCard
          title="Total Applications"
          value={totalLeaves}
          icon={FileText}
          color="blue"
        />
        <MetricCard
          title="Approved Leaves"
          value={approvedLeaves}
          icon={CheckCircle}
          color="green"
        />
        <MetricCard
          title="Pending Approval"
          value={pendingLeaves}
          icon={Clock}
          color="yellow"
        />
        <MetricCard
          title="Total Days Taken"
          value={totalDays}
          icon={Calendar}
          color="purple"
        />
      </motion.div>

      {/* Action Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card>
          <div className="flex items-center justify-between">
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
              {[
                { key: "all", label: "All Leaves" },
                { key: "approved", label: "Approved" },
                { key: "pending", label: "Pending" },
                { key: "rejected", label: "Rejected" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setFilter(tab.key)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    filter === tab.key
                      ? "bg-white text-green-600 shadow-sm"
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowApplyForm(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all duration-300"
            >
              <Plus className="w-4 h-4" />
              <span>Apply for Leave</span>
            </motion.button>
          </div>
        </Card>
      </motion.div>

      {/* Apply Leave Form */}
      {showApplyForm && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <Card title="Apply for Leave">
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Leave Type
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent">
                    <option value="sick">Sick Leave</option>
                    <option value="personal">Personal Leave</option>
                    <option value="emergency">Emergency Leave</option>
                    <option value="vacation">Vacation Leave</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Duration
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent">
                    <option value="half">Half Day</option>
                    <option value="full">Full Day</option>
                    <option value="multiple">Multiple Days</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Date
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reason
                </label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Please provide a detailed reason for your leave application"
                ></textarea>
              </div>

              <div className="flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowApplyForm(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all duration-300"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </Card>
        </motion.div>
      )}

      {/* Leave History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="space-y-4"
      >
        {filteredLeaves.map((leave, index) => (
          <motion.div
            key={leave.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <div
                      className={`p-2 rounded-lg ${
                        leave.status === "approved"
                          ? "bg-green-100 text-green-600"
                          : leave.status === "pending"
                          ? "bg-yellow-100 text-yellow-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {leave.status === "approved" ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : leave.status === "pending" ? (
                        <Clock className="w-5 h-5" />
                      ) : (
                        <XCircle className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 capitalize">
                        {leave.type} Leave
                      </h3>
                      <p className="text-sm text-gray-600">
                        {new Date(leave.startDate).toLocaleDateString()} -{" "}
                        {new Date(leave.endDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4">{leave.reason}</p>

                  <div className="flex items-center space-x-6 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>
                        Applied:{" "}
                        {new Date(leave.appliedDate).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>
                        {leave.days} day{leave.days > 1 ? "s" : ""}
                      </span>
                    </div>

                    {leave.approvedBy && (
                      <div className="flex items-center space-x-1">
                        <CheckCircle className="w-4 h-4" />
                        <span>Approved by: {leave.approvedBy}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="ml-6 flex flex-col items-end space-y-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                      leave.status
                    )}`}
                  >
                    {leave.status.charAt(0).toUpperCase() +
                      leave.status.slice(1)}
                  </span>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(
                      leave.type
                    )}`}
                  >
                    {leave.type.charAt(0).toUpperCase() + leave.type.slice(1)}
                  </span>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Leave Balance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card title="Leave Balance">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { type: "Sick Leave", used: 3, total: 12, color: "bg-red-500" },
              {
                type: "Personal Leave",
                used: 2,
                total: 8,
                color: "bg-blue-500",
              },
              {
                type: "Emergency Leave",
                used: 1,
                total: 5,
                color: "bg-orange-500",
              },
              {
                type: "Vacation Leave",
                used: 5,
                total: 15,
                color: "bg-green-500",
              },
            ].map((item, index) => (
              <motion.div
                key={item.type}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border border-gray-200"
              >
                <h4 className="font-semibold text-gray-800 mb-2">
                  {item.type}
                </h4>
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Used: {item.used}</span>
                  <span>Total: {item.total}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.used / item.total) * 100}%` }}
                    transition={{ delay: 0.7 + index * 0.1, duration: 0.8 }}
                    className={`${item.color} h-2 rounded-full`}
                  ></motion.div>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {item.total - item.used} days remaining
                </p>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default TeacherLeaves;
