"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Users,
  CheckCircle,
  XCircle,
  Clock,
  Save,
} from "lucide-react";
import Card from "../ui/Card";
import MetricCard from "../ui/MetricCard";
import { classes, students } from "../../data/dummyData";

const TeacherAttendance: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState(classes[0]);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [attendanceData, setAttendanceData] = useState<{
    [key: number]: "present" | "absent" | "late";
  }>({});

  const classStudents = students.filter(
    (student) =>
      student.class === selectedClass.name &&
      student.section === selectedClass.section
  );

  const handleAttendanceChange = (
    studentId: number,
    status: "present" | "absent" | "late"
  ) => {
    setAttendanceData((prev) => ({
      ...prev,
      [studentId]: status,
    }));
  };

  const getAttendanceStats = () => {
    const total = classStudents.length;
    const present = Object.values(attendanceData).filter(
      (status) => status === "present"
    ).length;
    const absent = Object.values(attendanceData).filter(
      (status) => status === "absent"
    ).length;
    const late = Object.values(attendanceData).filter(
      (status) => status === "late"
    ).length;

    return { total, present, absent, late };
  };

  const stats = getAttendanceStats();

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Mark Attendance
        </h1>
        <p className="text-gray-600">
          Record daily attendance for your classes
        </p>
      </motion.div>

      {/* Attendance Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        <MetricCard
          title="Total Students"
          value={stats.total}
          icon={Users}
          color="blue"
        />
        <MetricCard
          title="Present"
          value={stats.present}
          icon={CheckCircle}
          color="green"
        />
        <MetricCard
          title="Absent"
          value={stats.absent}
          icon={XCircle}
          color="red"
        />
        <MetricCard
          title="Late"
          value={stats.late}
          icon={Clock}
          color="yellow"
        />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Class Selection */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card title="Select Class">
            <div className="space-y-3">
              {classes.map((classItem, index) => (
                <motion.button
                  key={classItem.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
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
                    {classItem.students} students
                  </div>
                </motion.button>
              ))}
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </Card>
        </motion.div>

        {/* Attendance Marking */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-3"
        >
          <Card
            title={`${selectedClass.name} - Section ${selectedClass.section}`}
            subtitle={`Mark attendance for ${new Date(
              selectedDate
            ).toLocaleDateString()}`}
            action={
              <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                <Save className="w-4 h-4" />
                <span>Save Attendance</span>
              </button>
            }
          >
            <div className="space-y-4">
              {classStudents.map((student, index) => (
                <motion.div
                  key={student.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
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

                  <div className="flex items-center space-x-2">
                    {[
                      {
                        status: "present",
                        label: "Present",
                        color: "green",
                        icon: CheckCircle,
                      },
                      {
                        status: "absent",
                        label: "Absent",
                        color: "red",
                        icon: XCircle,
                      },
                      {
                        status: "late",
                        label: "Late",
                        color: "yellow",
                        icon: Clock,
                      },
                    ].map(({ status, label, color, icon: Icon }) => (
                      <motion.button
                        key={status}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() =>
                          handleAttendanceChange(student.id, status as any)
                        }
                        className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                          attendanceData[student.id] === status
                            ? `bg-${color}-500 text-white shadow-lg`
                            : `bg-${color}-100 text-${color}-700 hover:bg-${color}-200`
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="text-sm font-medium">{label}</span>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="mt-6 flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
              <div className="text-sm text-blue-700">
                <strong>Quick Actions:</strong> Mark all students as present or
                absent
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => {
                    const newData: { [key: number]: "present" } = {};
                    classStudents.forEach((student) => {
                      newData[student.id] = "present";
                    });
                    setAttendanceData(newData);
                  }}
                  className="px-3 py-1 bg-green-500 text-white rounded-lg text-sm hover:bg-green-600 transition-colors"
                >
                  Mark All Present
                </button>
                <button
                  onClick={() => {
                    const newData: { [key: number]: "absent" } = {};
                    classStudents.forEach((student) => {
                      newData[student.id] = "absent";
                    });
                    setAttendanceData(newData);
                  }}
                  className="px-3 py-1 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600 transition-colors"
                >
                  Mark All Absent
                </button>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default TeacherAttendance;
