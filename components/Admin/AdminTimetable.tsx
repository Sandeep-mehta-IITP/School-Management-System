"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Clock,
  Plus,
  Edit,
  Trash2,
  Users,
  BookOpen,
  MapPin,
  Filter,
  Download,
  Upload,
} from "lucide-react";
import Card from "../ui/Card";
import MetricCard from "../ui/MetricCard";

import { timetable, classes, subjects, teachers } from "../../data/dummyData";

const AdminTimetable: React.FC = () => {
  const [activeView, setActiveView] = useState("weekly");
  const [selectedClass, setSelectedClass] = useState("all");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedDay, setSelectedDay] = useState("Monday");

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const timeSlots = [
    "9:00-10:00",
    "10:00-11:00",
    "11:30-12:30",
    "12:30-1:30",
    "2:30-3:30",
  ];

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

  const getSubjectColor = (subject: string) => {
    const colors = {
      Mathematics: "from-blue-500 to-indigo-600",
      Physics: "from-green-500 to-emerald-600",
      Chemistry: "from-purple-500 to-indigo-600",
      Biology: "from-yellow-500 to-orange-600",
      English: "from-pink-500 to-rose-600",
      History: "from-teal-500 to-cyan-600",
    };
    return (
      colors[subject as keyof typeof colors] || "from-gray-500 to-gray-600"
    );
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
          Timetable Management
        </h1>
        <p className="text-gray-600">
          Manage class schedules and time allocations
        </p>
      </motion.div>

      {/* Timetable Metrics */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        <MetricCard
          title="Total Classes"
          value={classes.length}
          icon={Users}
          color="red"
        />
        <MetricCard
          title="Subjects"
          value={subjects.length}
          icon={BookOpen}
          color="blue"
        />
        <MetricCard
          title="Time Slots"
          value={timeSlots.length}
          icon={Clock}
          color="green"
        />
        <MetricCard
          title="Weekly Periods"
          value={timetable.length * timeSlots.length}
          icon={Calendar}
          color="purple"
        />
      </motion.div>

      {/* Control Panel */}
      <motion.div variants={itemVariants}>
        <Card>
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
                {[
                  { key: "weekly", label: "Weekly View" },
                  { key: "daily", label: "Daily View" },
                  { key: "teacher", label: "Teacher View" },
                ].map((view) => (
                  <motion.button
                    key={view.key}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveView(view.key)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      activeView === view.key
                        ? "bg-white text-red-600 shadow-sm"
                        : "text-gray-600 hover:text-gray-800"
                    }`}
                  >
                    {view.label}
                  </motion.button>
                ))}
              </div>

              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="all">All Classes</option>
                {classes.map((cls) => (
                  <option key={cls.id} value={cls.id}>
                    {cls.name} - Section {cls.section}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center space-x-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Export</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Upload className="w-4 h-4" />
                <span>Import</span>
              </motion.button>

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
                <span>Add Period</span>
              </motion.button>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Weekly Timetable View */}
      <AnimatePresence mode="wait">
        {activeView === "weekly" && (
          <motion.div
            key="weekly"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card
              title="Weekly Timetable"
              subtitle="Complete weekly schedule overview"
            >
              <div className="overflow-x-auto">
                <table className="w-full min-w-[800px]">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-4 px-4 font-semibold text-gray-800 bg-gray-50 rounded-tl-lg">
                        Time
                      </th>
                      {days.map((day) => (
                        <th
                          key={day}
                          className="text-center py-4 px-4 font-semibold text-gray-800 bg-gray-50"
                        >
                          {day}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {timeSlots.map((timeSlot, timeIndex) => (
                      <motion.tr
                        key={timeSlot}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: timeIndex * 0.1 }}
                        className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors"
                      >
                        <td className="py-4 px-4 font-medium text-gray-700 bg-gray-50/50">
                          <div className="flex items-center space-x-2">
                            <Clock className="w-4 h-4 text-gray-500" />
                            <span>{timeSlot}</span>
                          </div>
                        </td>
                        {days.map((day) => {
                          const daySchedule = timetable.find(
                            (t) => t.day === day
                          );
                          const period = daySchedule?.periods[timeIndex];

                          return (
                            <td
                              key={`${day}-${timeSlot}`}
                              className="py-2 px-2"
                            >
                              {period ? (
                                <motion.div
                                  whileHover={{ scale: 1.05, rotate: 1 }}
                                  className={`p-3 rounded-xl bg-gradient-to-br ${getSubjectColor(
                                    period.subject
                                  )} text-white shadow-lg cursor-pointer relative group`}
                                >
                                  <div className="text-sm font-semibold mb-1">
                                    {period.subject}
                                  </div>
                                  <div className="text-xs opacity-90 mb-1">
                                    {period.teacher}
                                  </div>
                                  <div className="flex items-center justify-between text-xs opacity-80">
                                    <div className="flex items-center space-x-1">
                                      <MapPin className="w-3 h-3" />
                                      <span>{period.room}</span>
                                    </div>
                                    <span>{period.class}</span>
                                  </div>

                                  {/* Hover Actions */}
                                  <div className="absolute inset-0 bg-black/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                                    <motion.button
                                      whileHover={{ scale: 1.1 }}
                                      whileTap={{ scale: 0.9 }}
                                      className="p-1 bg-white/20 rounded-md hover:bg-white/30 transition-colors"
                                    >
                                      <Edit className="w-3 h-3 text-white" />
                                    </motion.button>
                                    <motion.button
                                      whileHover={{ scale: 1.1 }}
                                      whileTap={{ scale: 0.9 }}
                                      className="p-1 bg-white/20 rounded-md hover:bg-white/30 transition-colors"
                                    >
                                      <Trash2 className="w-3 h-3 text-white" />
                                    </motion.button>
                                  </div>
                                </motion.div>
                              ) : (
                                <motion.div
                                  whileHover={{ scale: 1.02 }}
                                  className="p-3 border-2 border-dashed border-gray-300 rounded-xl text-center text-gray-400 hover:border-red-300 hover:text-red-400 transition-colors cursor-pointer"
                                  onClick={() => setShowCreateForm(true)}
                                >
                                  <Plus className="w-4 h-4 mx-auto mb-1" />
                                  <span className="text-xs">Add Period</span>
                                </motion.div>
                              )}
                            </td>
                          );
                        })}
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </motion.div>
        )}

        {activeView === "daily" && (
          <motion.div
            key="daily"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card
              title="Daily Schedule"
              subtitle="Detailed view of daily periods"
            >
              <div className="mb-6">
                <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
                  {days.map((day) => (
                    <motion.button
                      key={day}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedDay(day)}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                        selectedDay === day
                          ? "bg-white text-red-600 shadow-sm"
                          : "text-gray-600 hover:text-gray-800"
                      }`}
                    >
                      {day}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {timetable
                  .find((t) => t.day === selectedDay)
                  ?.periods.map((period, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{
                        scale: 1.05,
                        boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                        transition: { duration: 0.3 },
                      }}
                    >
                      <Card>
                        <div className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <motion.div
                              whileHover={{ scale: 1.1, rotate: 5 }}
                              className={`w-12 h-12 bg-gradient-to-br ${getSubjectColor(
                                period.subject
                              )} rounded-xl flex items-center justify-center`}
                            >
                              <BookOpen className="w-6 h-6 text-white" />
                            </motion.div>
                            <div className="flex space-x-2">
                              <motion.button
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                whileTap={{ scale: 0.9 }}
                                className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                              >
                                <Edit className="w-4 h-4" />
                              </motion.button>
                              <motion.button
                                whileHover={{ scale: 1.1, rotate: -5 }}
                                whileTap={{ scale: 0.9 }}
                                className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </motion.button>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div>
                              <h3 className="text-lg font-semibold text-gray-800">
                                {period.subject}
                              </h3>
                              <p className="text-sm text-gray-600">
                                {period.teacher}
                              </p>
                            </div>

                            <div className="space-y-2">
                              <div className="flex items-center space-x-2 text-sm text-gray-600">
                                <Clock className="w-4 h-4" />
                                <span>{period.time}</span>
                              </div>
                              <div className="flex items-center space-x-2 text-sm text-gray-600">
                                <MapPin className="w-4 h-4" />
                                <span>Room {period.room}</span>
                              </div>
                              <div className="flex items-center space-x-2 text-sm text-gray-600">
                                <Users className="w-4 h-4" />
                                <span>{period.class}</span>
                              </div>
                            </div>

                            <div className="pt-3 border-t border-gray-200">
                              <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium">
                                Period {index + 1}
                              </span>
                            </div>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
              </div>
            </Card>
          </motion.div>
        )}

        {activeView === "teacher" && (
          <motion.div
            key="teacher"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card title="Teacher Schedule" subtitle="View schedules by teacher">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teachers.map((teacher, index) => (
                  <motion.div
                    key={teacher.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                      transition: { duration: 0.3 },
                    }}
                  >
                    <Card>
                      <div className="p-6">
                        <div className="flex items-center space-x-4 mb-4">
                          <motion.div
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-600 rounded-xl flex items-center justify-center"
                          >
                            <Users className="w-6 h-6 text-white" />
                          </motion.div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-800">
                              {teacher.name}
                            </h3>
                            <p className="text-sm text-gray-600">
                              {teacher.department}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div>
                            <h4 className="text-sm font-semibold text-gray-700 mb-2">
                              Subjects
                            </h4>
                            <div className="flex flex-wrap gap-1">
                              {teacher.subjects.map((subject) => (
                                <span
                                  key={subject}
                                  className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium"
                                >
                                  {subject}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h4 className="text-sm font-semibold text-gray-700 mb-2">
                              Classes
                            </h4>
                            <div className="flex flex-wrap gap-1">
                              {teacher.classes.map((cls) => (
                                <span
                                  key={cls}
                                  className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium"
                                >
                                  {cls}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="pt-3 border-t border-gray-200">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">
                                Weekly Periods
                              </span>
                              <span className="font-semibold text-gray-800">
                                {Math.floor(Math.random() * 15) + 10}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create Period Form */}
      <AnimatePresence>
        {showCreateForm && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <Card title="Add New Period">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Day
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300">
                      {days.map((day) => (
                        <option key={day} value={day}>
                          {day}
                        </option>
                      ))}
                    </select>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Time Slot
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300">
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300">
                      {subjects.map((subject) => (
                        <option key={subject.id} value={subject.name}>
                          {subject.name}
                        </option>
                      ))}
                    </select>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Teacher
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300">
                      {teachers.map((teacher) => (
                        <option key={teacher.id} value={teacher.name}>
                          {teacher.name}
                        </option>
                      ))}
                    </select>
                  </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Class
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300">
                      {classes.map((cls) => (
                        <option
                          key={cls.id}
                          value={`${cls.name} ${cls.section}`}
                        >
                          {cls.name} - Section {cls.section}
                        </option>
                      ))}
                    </select>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Room
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                      placeholder="e.g., 101, Lab-A"
                    />
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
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
                    className="px-8 py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all duration-300"
                  >
                    Add Period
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

export default AdminTimetable;
