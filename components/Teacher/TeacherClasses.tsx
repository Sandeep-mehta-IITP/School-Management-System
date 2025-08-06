"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Users, BookOpen, TrendingUp, Calendar, Eye, Edit } from "lucide-react";
import Card from "../ui/Card";
import MetricCard from "../ui/MetricCard";
import { classes, students, performanceData } from "../../data/dummyData";

const TeacherClasses: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState(classes[0]);

  const classStudents = students.filter(
    (student) =>
      student.class === selectedClass.name &&
      student.section === selectedClass.section
  );

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">My Classes</h1>
        <p className="text-gray-600">
          Manage your assigned classes and students
        </p>
      </motion.div>

      {/* Class Overview Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        <MetricCard
          title="Total Classes"
          value={classes.length}
          icon={BookOpen}
          color="green"
        />
        <MetricCard
          title="Total Students"
          value={classes.reduce((sum, cls) => sum + cls.students, 0)}
          icon={Users}
          color="blue"
        />
        <MetricCard
          title="Average Performance"
          value={`${(
            classes.reduce((sum, cls) => sum + cls.averagePerformance, 0) /
            classes.length
          ).toFixed(1)}%`}
          icon={TrendingUp}
          color="purple"
        />
        <MetricCard
          title="Average Attendance"
          value={`${(
            classes.reduce((sum, cls) => sum + cls.averageAttendance, 0) /
            classes.length
          ).toFixed(1)}%`}
          icon={Calendar}
          color="yellow"
        />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Classes List */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card title="My Classes" subtitle="Select a class to view details">
            <div className="space-y-3">
              {classes.map((classItem, index) => (
                <motion.div
                  key={classItem.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  onClick={() => setSelectedClass(classItem)}
                  className={`p-4 rounded-lg cursor-pointer transition-all duration-300 ${
                    selectedClass.id === classItem.id
                      ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg"
                      : "bg-gray-50 hover:bg-gray-100 hover:shadow-md"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4
                        className={`font-semibold ${
                          selectedClass.id === classItem.id
                            ? "text-white"
                            : "text-gray-800"
                        }`}
                      >
                        {classItem.name} - Section {classItem.section}
                      </h4>
                      <p
                        className={`text-sm ${
                          selectedClass.id === classItem.id
                            ? "text-green-100"
                            : "text-gray-600"
                        }`}
                      >
                        {classItem.students} students
                      </p>
                    </div>
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        selectedClass.id === classItem.id
                          ? "bg-white/20"
                          : "bg-green-100"
                      }`}
                    >
                      <Users
                        className={`w-5 h-5 ${
                          selectedClass.id === classItem.id
                            ? "text-white"
                            : "text-green-600"
                        }`}
                      />
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-4">
                    <div>
                      <p
                        className={`text-xs ${
                          selectedClass.id === classItem.id
                            ? "text-green-100"
                            : "text-gray-500"
                        }`}
                      >
                        Performance
                      </p>
                      <p
                        className={`font-semibold ${
                          selectedClass.id === classItem.id
                            ? "text-white"
                            : "text-gray-800"
                        }`}
                      >
                        {classItem.averagePerformance}%
                      </p>
                    </div>
                    <div>
                      <p
                        className={`text-xs ${
                          selectedClass.id === classItem.id
                            ? "text-green-100"
                            : "text-gray-500"
                        }`}
                      >
                        Attendance
                      </p>
                      <p
                        className={`font-semibold ${
                          selectedClass.id === classItem.id
                            ? "text-white"
                            : "text-gray-800"
                        }`}
                      >
                        {classItem.averageAttendance}%
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Class Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2"
        >
          <Card
            title={`${selectedClass.name} - Section ${selectedClass.section}`}
            subtitle={`${selectedClass.students} students enrolled`}
            action={
              <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                <Edit className="w-4 h-4" />
                <span>Manage Class</span>
              </button>
            }
          >
            {/* Class Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-blue-600">Avg Performance</p>
                    <p className="text-xl font-bold text-blue-800">
                      {selectedClass.averagePerformance}%
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-green-600">Avg Attendance</p>
                    <p className="text-xl font-bold text-green-800">
                      {selectedClass.averageAttendance}%
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-purple-600">Subjects</p>
                    <p className="text-xl font-bold text-purple-800">
                      {selectedClass.subjects.length}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Subjects */}
            <div className="mb-6">
              <h4 className="font-semibold text-gray-800 mb-3">
                Subjects Taught
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedClass.subjects.map((subject, index) => (
                  <motion.span
                    key={subject}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="px-3 py-1 bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 rounded-full text-sm font-medium border border-green-200"
                  >
                    {subject}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Students List */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Students</h4>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {classStudents.map((student, index) => (
                  <motion.div
                    key={student.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.05 }}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <img
                        src={student.avatar || "/placeholder.svg"}
                        alt={student.name}
                        className="w-10 h-10 rounded-full border-2 border-gray-200"
                      />
                      <div>
                        <h5 className="font-medium text-gray-800">
                          {student.name}
                        </h5>
                        <p className="text-sm text-gray-600">
                          Roll No: {student.rollNo}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="text-center">
                        <p className="text-xs text-gray-500">Performance</p>
                        <p className="font-semibold text-gray-800">
                          {student.performance}%
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-500">Attendance</p>
                        <p className="font-semibold text-gray-800">
                          {student.attendance}%
                        </p>
                      </div>
                      <button className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default TeacherClasses;
