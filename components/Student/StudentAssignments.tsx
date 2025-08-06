"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  Upload,
  Download,
} from "lucide-react";
import Card from "../ui/Card";
import MetricCard from "../ui/MetricCard";
import { assignments } from "../../data/dummyData";

const StudentAssignments: React.FC = () => {
  const [filter, setFilter] = useState("all");

  const filteredAssignments = assignments.filter((assignment) => {
    if (filter === "all") return true;
    return assignment.status === filter;
  });

  const pendingCount = assignments.filter((a) => a.status === "pending").length;
  const submittedCount = assignments.filter(
    (a) => a.status === "submitted"
  ).length;
  const averageMarks =
    assignments
      .filter((a) => a.marks !== null)
      .reduce((sum, a) => sum + (a.marks || 0), 0) /
    assignments.filter((a) => a.marks !== null).length;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "submitted":
        return CheckCircle;
      case "pending":
        return Clock;
      default:
        return AlertCircle;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "submitted":
        return "text-green-600 bg-green-100";
      case "pending":
        return "text-yellow-600 bg-yellow-100";
      default:
        return "text-red-600 bg-red-100";
    }
  };

  const getDaysUntilDue = (dueDate: string) => {
    const due = new Date(dueDate);
    const today = new Date();
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Assignments</h1>
        <p className="text-gray-600">Manage your assignments and submissions</p>
      </motion.div>

      {/* Assignment Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <MetricCard
          title="Pending Assignments"
          value={pendingCount}
          icon={Clock}
          color="yellow"
        />
        <MetricCard
          title="Submitted Assignments"
          value={submittedCount}
          icon={CheckCircle}
          color="green"
        />
        <MetricCard
          title="Average Marks"
          value={`${averageMarks.toFixed(1)}%`}
          icon={FileText}
          color="blue"
        />
      </motion.div>

      {/* Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card>
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
            {[
              { key: "all", label: "All Assignments" },
              { key: "pending", label: "Pending" },
              { key: "submitted", label: "Submitted" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                  filter === tab.key
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Assignments List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="space-y-4"
      >
        {filteredAssignments.map((assignment, index) => {
          const StatusIcon = getStatusIcon(assignment.status);
          const daysUntilDue = getDaysUntilDue(assignment.dueDate);

          return (
            <motion.div
              key={assignment.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <div
                        className={`p-2 rounded-lg ${getStatusColor(
                          assignment.status
                        )}`}
                      >
                        <StatusIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800">
                          {assignment.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {assignment.subject}
                        </p>
                      </div>
                    </div>

                    <p className="text-gray-700 mb-4">
                      {assignment.description}
                    </p>

                    <div className="flex items-center space-x-6 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>
                          Due:{" "}
                          {new Date(assignment.dueDate).toLocaleDateString()}
                        </span>
                      </div>

                      {assignment.status === "pending" && (
                        <div
                          className={`flex items-center space-x-1 ${
                            daysUntilDue <= 1
                              ? "text-red-600"
                              : daysUntilDue <= 3
                              ? "text-yellow-600"
                              : "text-green-600"
                          }`}
                        >
                          <AlertCircle className="w-4 h-4" />
                          <span>
                            {daysUntilDue > 0
                              ? `${daysUntilDue} days left`
                              : "Overdue"}
                          </span>
                        </div>
                      )}

                      {assignment.submittedDate && (
                        <div className="flex items-center space-x-1 text-green-600">
                          <CheckCircle className="w-4 h-4" />
                          <span>
                            Submitted:{" "}
                            {new Date(
                              assignment.submittedDate
                            ).toLocaleDateString()}
                          </span>
                        </div>
                      )}

                      {assignment.marks && (
                        <div className="flex items-center space-x-1 text-blue-600">
                          <FileText className="w-4 h-4" />
                          <span>Marks: {assignment.marks}/100</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="ml-6 flex flex-col space-y-2">
                    {assignment.status === "pending" ? (
                      <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        <Upload className="w-4 h-4" />
                        <span>Submit</span>
                      </button>
                    ) : (
                      <button className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
                        <Download className="w-4 h-4" />
                        <span>Download</span>
                      </button>
                    )}

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium text-center ${getStatusColor(
                        assignment.status
                      )}`}
                    >
                      {assignment.status.charAt(0).toUpperCase() +
                        assignment.status.slice(1)}
                    </span>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default StudentAssignments;
