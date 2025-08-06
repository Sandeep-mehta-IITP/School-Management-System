"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, TrendingUp, Clock, AlertCircle } from "lucide-react";
import Card from "../ui/Card";
import MetricCard from "../ui/MetricCard";
import { attendance } from "../../data/dummyData";

const StudentAttendance: React.FC = () => {
  const [selectedMonth, setSelectedMonth] = useState("January 2024");

  // Generate calendar days for current month
  const generateCalendarDays = () => {
    const days = [];
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);

      const dateStr = date.toISOString().split("T")[0];
      const attendanceRecord = attendance.monthly.find(
        (a) => a.date === dateStr
      );

      days.push({
        date: date.getDate(),
        fullDate: dateStr,
        isCurrentMonth: date.getMonth() === month,
        status: attendanceRecord?.status || null,
        reason: attendanceRecord?.reason || null,
      });
    }
    return days;
  };

  const calendarDays = generateCalendarDays();
  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const getStatusColor = (status: string | null) => {
    switch (status) {
      case "present":
        return "bg-green-500";
      case "absent":
        return "bg-red-500";
      case "late":
        return "bg-yellow-500";
      default:
        return "bg-gray-200";
    }
  };

  const getStatusText = (status: string | null) => {
    switch (status) {
      case "present":
        return "Present";
      case "absent":
        return "Absent";
      case "late":
        return "Late";
      default:
        return "No Data";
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
          Attendance Record
        </h1>
        <p className="text-gray-600">
          Track your daily attendance and performance
        </p>
      </motion.div>

      {/* Attendance Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <MetricCard
          title="Overall Attendance"
          value={`${attendance.percentage.overall}%`}
          icon={TrendingUp}
          color="green"
          trend={{ value: 2, isPositive: true }}
        />
        <MetricCard
          title="Days Present"
          value="23"
          icon={Calendar}
          color="blue"
        />
        <MetricCard
          title="Days Absent"
          value="2"
          icon={AlertCircle}
          color="red"
        />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar View */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2"
        >
          <Card title="Monthly Calendar" subtitle={selectedMonth}>
            <div className="mb-4">
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>January 2024</option>
                <option>December 2023</option>
                <option>November 2023</option>
              </select>
            </div>

            <div className="grid grid-cols-7 gap-1 mb-2">
              {weekDays.map((day) => (
                <div
                  key={day}
                  className="text-center text-sm font-semibold text-gray-600 py-2"
                >
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((day, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.01 }}
                  className={`relative aspect-square flex items-center justify-center text-sm rounded-lg cursor-pointer transition-all ${
                    day.isCurrentMonth
                      ? "text-gray-800 hover:bg-gray-100"
                      : "text-gray-400"
                  }`}
                >
                  <span>{day.date}</span>
                  {day.status && day.isCurrentMonth && (
                    <div
                      className={`absolute bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 rounded-full ${getStatusColor(
                        day.status
                      )}`}
                    ></div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center space-x-6 mt-6 pt-4 border-t border-gray-200">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Present</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Absent</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Late</span>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Subject-wise Attendance */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card title="Subject-wise Attendance">
            <div className="space-y-4">
              {Object.entries(attendance.percentage.subjects).map(
                ([subject, percentage]) => (
                  <div key={subject} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700">
                        {subject}
                      </span>
                      <span className="text-sm font-bold text-gray-800">
                        {percentage}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className={`h-2 rounded-full ${
                          percentage >= 90
                            ? "bg-green-500"
                            : percentage >= 75
                            ? "bg-yellow-500"
                            : "bg-red-500"
                        }`}
                      ></motion.div>
                    </div>
                  </div>
                )
              )}
            </div>
          </Card>

          {/* Recent Absences */}
          <Card title="Recent Absences" className="mt-6">
            <div className="space-y-3">
              {attendance.monthly
                .filter((a) => a.status === "absent")
                .slice(0, 3)
                .map((record, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 p-3 bg-red-50 border border-red-200 rounded-lg"
                  >
                    <AlertCircle className="w-5 h-5 text-red-500" />
                    <div>
                      <p className="text-sm font-medium text-red-800">
                        {new Date(record.date).toLocaleDateString()}
                      </p>
                      <p className="text-xs text-red-600">{record.reason}</p>
                    </div>
                  </div>
                ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default StudentAttendance;
