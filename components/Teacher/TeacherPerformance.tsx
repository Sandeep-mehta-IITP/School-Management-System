"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  TrendingUp,
  Users,
  Award,
  Eye,
  Download,
} from "lucide-react";
import Card from "../ui/Card";
import MetricCard from "../ui/MetricCard";
import { classes, students, performanceData } from "../../data/dummyData";

const TeacherPerformance: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState(classes[0]);
  const [viewType, setViewType] = useState("class");

  const classStudents = students.filter(
    (student) =>
      student.class === selectedClass.name &&
      student.section === selectedClass.section
  );

  const getPerformanceColor = (performance: number) => {
    if (performance >= 90) return "text-green-600 bg-green-100";
    if (performance >= 75) return "text-blue-600 bg-blue-100";
    if (performance >= 60) return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Student Performance
        </h1>
        <p className="text-gray-600">
          Track and analyze student academic performance
        </p>
      </motion.div>

      {/* Performance Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        <MetricCard
          title="Average Performance"
          value={`${selectedClass.averagePerformance}%`}
          icon={BarChart3}
          color="blue"
          trend={{ value: 3.2, isPositive: true }}
        />
        <MetricCard
          title="Top Performers"
          value={classStudents.filter((s) => s.performance >= 90).length}
          icon={Award}
          color="green"
        />
        <MetricCard
          title="Need Attention"
          value={classStudents.filter((s) => s.performance < 60).length}
          icon={TrendingUp}
          color="red"
        />
        <MetricCard title="Class Rank" value="#2" icon={Users} color="purple" />
      </motion.div>

      {/* View Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card>
          <div className="flex items-center justify-between">
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
              {[
                { key: "class", label: "Class Performance" },
                { key: "subject", label: "Subject Analysis" },
                { key: "individual", label: "Individual Students" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setViewType(tab.key)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    viewType === tab.key
                      ? "bg-white text-green-600 shadow-sm"
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              <Download className="w-4 h-4" />
              <span>Export Report</span>
            </button>
          </div>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Class Selection */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card title="Select Class">
            <div className="space-y-3">
              {classes.map((classItem, index) => (
                <motion.button
                  key={classItem.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  onClick={() => setSelectedClass(classItem)}
                  className={`w-full p-3 rounded-lg text-left transition-all duration-300 ${
                    selectedClass.id === classItem.id
                      ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg"
                      : "bg-gray-50 hover:bg-gray-100 hover:shadow-md"
                  }`}
                >
                  <div className="font-semibold">
                    {classItem.name} - {classItem.section}
                  </div>
                  <div
                    className={`text-sm ${
                      selectedClass.id === classItem.id
                        ? "text-green-100"
                        : "text-gray-600"
                    }`}
                  >
                    Avg: {classItem.averagePerformance}%
                  </div>
                </motion.button>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Performance Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-3"
        >
          {viewType === "class" && (
            <Card title="Class Performance Overview">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-3">
                    Performance Distribution
                  </h4>
                  <div className="space-y-2">
                    {[
                      {
                        range: "90-100%",
                        count: classStudents.filter((s) => s.performance >= 90)
                          .length,
                        color: "bg-green-500",
                      },
                      {
                        range: "75-89%",
                        count: classStudents.filter(
                          (s) => s.performance >= 75 && s.performance < 90
                        ).length,
                        color: "bg-blue-500",
                      },
                      {
                        range: "60-74%",
                        count: classStudents.filter(
                          (s) => s.performance >= 60 && s.performance < 75
                        ).length,
                        color: "bg-yellow-500",
                      },
                      {
                        range: "Below 60%",
                        count: classStudents.filter((s) => s.performance < 60)
                          .length,
                        color: "bg-red-500",
                      },
                    ].map((item, index) => (
                      <div
                        key={item.range}
                        className="flex items-center justify-between"
                      >
                        <span className="text-sm text-gray-700">
                          {item.range}
                        </span>
                        <div className="flex items-center space-x-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{
                                width: `${
                                  (item.count / classStudents.length) * 100
                                }%`,
                              }}
                              transition={{
                                delay: 0.6 + index * 0.1,
                                duration: 0.8,
                              }}
                              className={`${item.color} h-2 rounded-full`}
                            ></motion.div>
                          </div>
                          <span className="text-sm font-semibold text-gray-800">
                            {item.count}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                  <h4 className="font-semibold text-green-800 mb-3">
                    Class Statistics
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">
                        Highest Score
                      </span>
                      <span className="font-semibold text-gray-800">
                        {Math.max(...classStudents.map((s) => s.performance))}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">
                        Lowest Score
                      </span>
                      <span className="font-semibold text-gray-800">
                        {Math.min(...classStudents.map((s) => s.performance))}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">
                        Class Average
                      </span>
                      <span className="font-semibold text-gray-800">
                        {selectedClass.averagePerformance}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Pass Rate</span>
                      <span className="font-semibold text-gray-800">
                        {Math.round(
                          (classStudents.filter((s) => s.performance >= 60)
                            .length /
                            classStudents.length) *
                            100
                        )}
                        %
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {viewType === "subject" && (
            <Card title="Subject-wise Performance">
              <div className="space-y-4">
                {performanceData.subjectPerformance.map((subject, index) => (
                  <motion.div
                    key={subject.subject}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-800">
                        {subject.subject}
                      </h4>
                      <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-600">
                          Avg: {subject.average}%
                        </span>
                        <span className="text-sm text-gray-600">
                          Pass: {subject.passRate}%
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                          <span>Performance</span>
                          <span>{subject.average}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${subject.average}%` }}
                            transition={{
                              delay: 0.7 + index * 0.1,
                              duration: 0.8,
                            }}
                            className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full"
                          ></motion.div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                          <span>Pass Rate</span>
                          <span>{subject.passRate}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${subject.passRate}%` }}
                            transition={{
                              delay: 0.8 + index * 0.1,
                              duration: 0.8,
                            }}
                            className="bg-gradient-to-r from-green-500 to-emerald-600 h-2 rounded-full"
                          ></motion.div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          )}

          {viewType === "individual" && (
            <Card title="Individual Student Performance">
              <div className="space-y-3">
                {classStudents.map((student, index) => (
                  <motion.div
                    key={student.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.05 }}
                    className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex items-center space-x-4">
                      <img
                        src={student.avatar || "/placeholder.svg"}
                        alt={student.name}
                        className="w-12 h-12 rounded-full border-2 border-gray-200"
                      />
                      <div>
                        <h4 className="font-semibold text-gray-800">
                          {student.name}
                        </h4>
                        <p className="text-sm text-gray-600">
                          Roll No: {student.rollNo}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-6">
                      <div className="text-center">
                        <p className="text-xs text-gray-500">Performance</p>
                        <p className="font-bold text-gray-800">
                          {student.performance}%
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-500">Attendance</p>
                        <p className="font-bold text-gray-800">
                          {student.attendance}%
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${getPerformanceColor(
                          student.performance
                        )}`}
                      >
                        {student.performance >= 90
                          ? "Excellent"
                          : student.performance >= 75
                          ? "Good"
                          : student.performance >= 60
                          ? "Average"
                          : "Needs Improvement"}
                      </span>
                      <button className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default TeacherPerformance;
