"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Users,
  TrendingUp,
  Calendar,
  Award,
  BookOpen,
  DollarSign,
  Target,
} from "lucide-react";
import Card from "../ui/Card";
import MetricCard from "../ui/MetricCard";
import {
  schoolStats,
  performanceData,
  financialData,
} from "../../data/dummyData";

const PrincipalOverview: React.FC = () => {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          School Overview
        </h1>
        <p className="text-gray-600">
          Comprehensive view of school performance and statistics
        </p>
      </motion.div>

      {/* Key Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <MetricCard
          title="Total Students"
          value={schoolStats.totalStudents}
          icon={Users}
          color="blue"
          trend={{ value: 8, isPositive: true }}
        />
        <MetricCard
          title="Total Teachers"
          value={schoolStats.totalTeachers}
          icon={BookOpen}
          color="green"
          trend={{ value: 5, isPositive: true }}
        />
        <MetricCard
          title="Average Attendance"
          value={`${schoolStats.averageAttendance}%`}
          icon={Calendar}
          color="purple"
          trend={{ value: 3, isPositive: true }}
        />
        <MetricCard
          title="Pass Percentage"
          value={`${schoolStats.passPercentage}%`}
          icon={Award}
          color="yellow"
          trend={{ value: 2, isPositive: true }}
        />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Academic Performance */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card
            title="Academic Performance"
            subtitle="Subject-wise performance analysis"
          >
            <div className="space-y-4">
              {performanceData.subjectPerformance.map((subject, index) => (
                <motion.div
                  key={subject.subject}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg"
                >
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold text-gray-800">
                      {subject.subject}
                    </h4>
                    <div className="flex space-x-4 text-sm">
                      <span className="text-blue-600">
                        Avg: {subject.average}%
                      </span>
                      <span className="text-green-600">
                        Pass: {subject.passRate}%
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${subject.average}%` }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                      className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full"
                    ></motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Financial Overview */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card
            title="Financial Overview"
            subtitle="Revenue and expense tracking"
          >
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                      <DollarSign className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-green-600">Total Revenue</p>
                      <p className="text-xl font-bold text-green-800">
                        {schoolStats.totalRevenue}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-gradient-to-r from-red-50 to-pink-50 rounded-lg border border-red-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                      <Target className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-red-600">Total Expenses</p>
                      <p className="text-xl font-bold text-red-800">
                        {schoolStats.totalExpenses}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-3">
                  Fee Collection Status
                </h4>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-blue-600">
                    Collection Progress
                  </span>
                  <span className="text-sm font-bold text-blue-800">
                    {financialData.feeCollection.percentage}%
                  </span>
                </div>
                <div className="w-full bg-blue-200 rounded-full h-3">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${financialData.feeCollection.percentage}%`,
                    }}
                    transition={{ delay: 0.6, duration: 1 }}
                    className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full"
                  ></motion.div>
                </div>
                <div className="flex justify-between text-xs text-blue-600 mt-2">
                  <span>
                    Collected: $
                    {financialData.feeCollection.collected.toLocaleString()}
                  </span>
                  <span>
                    Pending: $
                    {financialData.feeCollection.pending.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Class Performance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card
          title="Class Performance Analysis"
          subtitle="Performance comparison across all classes"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {performanceData.classPerformance.map((classData, index) => (
              <motion.div
                key={classData.class}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200 hover:shadow-md transition-all duration-300"
              >
                <h4 className="font-semibold text-purple-800 mb-2">
                  {classData.class}
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-purple-600">Average</span>
                    <span className="font-bold text-purple-800">
                      {classData.average}%
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-purple-600">Students</span>
                    <span className="font-bold text-purple-800">
                      {classData.students}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-purple-600">Improvement</span>
                    <span className="font-bold text-green-600">
                      +{classData.improvement}%
                    </span>
                  </div>
                </div>
                <div className="mt-3 w-full bg-purple-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${classData.average}%` }}
                    transition={{ delay: 0.7 + index * 0.1, duration: 0.8 }}
                    className="bg-gradient-to-r from-purple-500 to-indigo-600 h-2 rounded-full"
                  ></motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default PrincipalOverview;
