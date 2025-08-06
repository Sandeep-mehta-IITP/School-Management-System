"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building,
  Plus,
  Edit,
  Trash2,
  Users,
  BookOpen,
  GraduationCap,
} from "lucide-react";
import Card from "../ui/Card";
import MetricCard from "../ui/MetricCard";

const AdminStructure: React.FC = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedType, setSelectedType] = useState("class");

  const classes = [
    {
      id: 1,
      name: "Class 10-A",
      students: 35,
      teacher: "John Smith",
      subjects: 8,
    },
    {
      id: 2,
      name: "Class 10-B",
      students: 32,
      teacher: "Jane Doe",
      subjects: 8,
    },
    {
      id: 3,
      name: "Class 9-A",
      students: 28,
      teacher: "Mike Johnson",
      subjects: 7,
    },
  ];

  const departments = [
    {
      id: 1,
      name: "Mathematics",
      teachers: 8,
      subjects: 5,
      head: "Dr. Sarah Wilson",
    },
    {
      id: 2,
      name: "Science",
      teachers: 12,
      subjects: 8,
      head: "Prof. David Brown",
    },
    {
      id: 3,
      name: "English",
      teachers: 6,
      subjects: 4,
      head: "Ms. Emily Davis",
    },
  ];

  const subjects = [
    {
      id: 1,
      name: "Mathematics",
      department: "Mathematics",
      classes: 15,
      teachers: 5,
    },
    { id: 2, name: "Physics", department: "Science", classes: 8, teachers: 3 },
    {
      id: 3,
      name: "Chemistry",
      department: "Science",
      classes: 8,
      teachers: 3,
    },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          School Structure
        </h1>
        <p className="text-gray-600">
          Manage classes, departments, and academic structure
        </p>
      </motion.div>

      {/* Structure Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        <MetricCard
          title="Total Classes"
          value={classes.length}
          icon={Building}
          color="blue"
        />
        <MetricCard
          title="Departments"
          value={departments.length}
          icon={GraduationCap}
          color="green"
        />
        <MetricCard
          title="Subjects"
          value={subjects.length}
          icon={BookOpen}
          color="purple"
        />
        <MetricCard
          title="Total Students"
          value={classes.reduce((sum, c) => sum + c.students, 0)}
          icon={Users}
          color="yellow"
        />
      </motion.div>

      {/* Navigation Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card>
          <div className="flex items-center justify-between">
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
              {[
                { key: "class", label: "Classes" },
                { key: "department", label: "Departments" },
                { key: "subject", label: "Subjects" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setSelectedType(tab.key)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    selectedType === tab.key
                      ? "bg-white text-red-600 shadow-sm"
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
              onClick={() => setShowAddForm(true)}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all duration-300"
            >
              <Plus className="w-4 h-4" />
              <span>
                Add{" "}
                {selectedType.charAt(0).toUpperCase() + selectedType.slice(1)}
              </span>
            </motion.button>
          </div>
        </Card>
      </motion.div>

      {/* Add Form */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            <Card
              title={`Add New ${
                selectedType.charAt(0).toUpperCase() + selectedType.slice(1)
              }`}
            >
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {selectedType === "class"
                        ? "Class Name"
                        : selectedType === "department"
                        ? "Department Name"
                        : "Subject Name"}
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder={`Enter ${selectedType} name`}
                    />
                  </div>

                  {selectedType === "class" && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Class Teacher
                      </label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent">
                        <option>Select Teacher</option>
                        <option>John Smith</option>
                        <option>Jane Doe</option>
                        <option>Mike Johnson</option>
                      </select>
                    </div>
                  )}

                  {selectedType === "department" && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Department Head
                      </label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent">
                        <option>Select Head</option>
                        <option>Dr. Sarah Wilson</option>
                        <option>Prof. David Brown</option>
                        <option>Ms. Emily Davis</option>
                      </select>
                    </div>
                  )}

                  {selectedType === "subject" && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Department
                      </label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent">
                        <option>Select Department</option>
                        <option>Mathematics</option>
                        <option>Science</option>
                        <option>English</option>
                      </select>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-end space-x-4">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-6 py-3 text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all duration-300"
                  >
                    Add{" "}
                    {selectedType.charAt(0).toUpperCase() +
                      selectedType.slice(1)}
                  </button>
                </div>
              </form>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content based on selected type */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        {selectedType === "class" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {classes.map((classItem, index) => (
              <motion.div
                key={classItem.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-gray-800">
                        {classItem.name}
                      </h3>
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Students:</span>
                        <span className="font-semibold text-gray-800">
                          {classItem.students}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Teacher:</span>
                        <span className="font-semibold text-gray-800">
                          {classItem.teacher}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Subjects:</span>
                        <span className="font-semibold text-gray-800">
                          {classItem.subjects}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {selectedType === "department" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept, index) => (
              <motion.div
                key={dept.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-gray-800">
                        {dept.name}
                      </h3>
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Teachers:</span>
                        <span className="font-semibold text-gray-800">
                          {dept.teachers}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Subjects:</span>
                        <span className="font-semibold text-gray-800">
                          {dept.subjects}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Head:</span>
                        <span className="font-semibold text-gray-800">
                          {dept.head}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {selectedType === "subject" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((subject, index) => (
              <motion.div
                key={subject.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-gray-800">
                        {subject.name}
                      </h3>
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Department:</span>
                        <span className="font-semibold text-gray-800">
                          {subject.department}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Classes:</span>
                        <span className="font-semibold text-gray-800">
                          {subject.classes}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Teachers:</span>
                        <span className="font-semibold text-gray-800">
                          {subject.teachers}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default AdminStructure;
