"use client";

import React from "react";
import { motion } from "framer-motion";
import { Download, FileText, Award, Calendar, BookOpen } from "lucide-react";
import Card from "../ui/Card";

const StudentDownloads: React.FC = () => {
  const downloadCategories = [
    {
      title: "Certificates",
      icon: Award,
      color: "bg-yellow-500",
      files: [
        { name: "Character Certificate", date: "2024-01-15", size: "245 KB" },
        { name: "Bonafide Certificate", date: "2024-01-10", size: "198 KB" },
        { name: "Transfer Certificate", date: "2023-12-20", size: "312 KB" },
      ],
    },
    {
      title: "Admit Cards",
      icon: Calendar,
      color: "bg-blue-500",
      files: [
        {
          name: "Mid-term Exam Admit Card",
          date: "2024-01-20",
          size: "156 KB",
        },
        { name: "Final Exam Admit Card", date: "2024-01-18", size: "167 KB" },
        { name: "Unit Test Admit Card", date: "2024-01-12", size: "145 KB" },
      ],
    },
    {
      title: "Study Materials",
      icon: BookOpen,
      color: "bg-green-500",
      files: [
        { name: "Mathematics Syllabus", date: "2024-01-08", size: "2.1 MB" },
        { name: "Physics Lab Manual", date: "2024-01-05", size: "3.4 MB" },
        { name: "Chemistry Notes", date: "2024-01-03", size: "1.8 MB" },
        {
          name: "English Literature Guide",
          date: "2024-01-01",
          size: "2.7 MB",
        },
      ],
    },
    {
      title: "Reports",
      icon: FileText,
      color: "bg-purple-500",
      files: [
        {
          name: "Progress Report - Term 1",
          date: "2024-01-25",
          size: "423 KB",
        },
        { name: "Attendance Report", date: "2024-01-22", size: "234 KB" },
        {
          name: "Academic Performance Report",
          date: "2024-01-20",
          size: "567 KB",
        },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Downloads</h1>
        <p className="text-gray-600">
          Access and download your academic documents
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {downloadCategories.map((category, categoryIndex) => {
          const Icon = category.icon;

          return (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.1 }}
            >
              <Card
                title={category.title}
                subtitle={`${category.files.length} files available`}
              >
                <div className="space-y-3">
                  {category.files.map((file, fileIndex) => (
                    <motion.div
                      key={fileIndex}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: categoryIndex * 0.1 + fileIndex * 0.05,
                      }}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-10 h-10 ${category.color} rounded-lg flex items-center justify-center`}
                        >
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-800">
                            {file.name}
                          </h4>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span>
                              {new Date(file.date).toLocaleDateString()}
                            </span>
                            <span>{file.size}</span>
                          </div>
                        </div>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download</span>
                      </motion.button>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Quick Download Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card title="Download Statistics">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { label: "Total Downloads", value: "47", color: "text-blue-600" },
              { label: "This Month", value: "12", color: "text-green-600" },
              { label: "Certificates", value: "8", color: "text-yellow-600" },
              {
                label: "Study Materials",
                value: "23",
                color: "text-purple-600",
              },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center p-4 bg-gray-50 rounded-lg"
              >
                <div className={`text-2xl font-bold ${stat.color} mb-1`}>
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default StudentDownloads;
