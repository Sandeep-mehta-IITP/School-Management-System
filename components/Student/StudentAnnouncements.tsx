"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Bell, Calendar, AlertCircle, Info, CheckCircle } from "lucide-react";
import Card from "../ui/Card";
import { announcements } from "../../data/dummyData";

const StudentAnnouncements: React.FC = () => {
  const [filter, setFilter] = useState("all");

  const filteredAnnouncements = announcements.filter((announcement) => {
    if (filter === "all") return true;
    return announcement.type === filter;
  });

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "high":
        return AlertCircle;
      case "medium":
        return Info;
      case "low":
        return CheckCircle;
      default:
        return Bell;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-600 bg-red-100 border-red-200";
      case "medium":
        return "text-yellow-600 bg-yellow-100 border-yellow-200";
      case "low":
        return "text-green-600 bg-green-100 border-green-200";
      default:
        return "text-blue-600 bg-blue-100 border-blue-200";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "exam":
        return "bg-red-100 text-red-800";
      case "event":
        return "bg-blue-100 text-blue-800";
      case "holiday":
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
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Announcements</h1>
        <p className="text-gray-600">
          Stay updated with latest school news and notices
        </p>
      </motion.div>

      {/* Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card>
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
            {[
              { key: "all", label: "All Announcements" },
              { key: "exam", label: "Exams" },
              { key: "event", label: "Events" },
              { key: "holiday", label: "Holidays" },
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

      {/* Announcements List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="space-y-4"
      >
        {filteredAnnouncements.map((announcement, index) => {
          const PriorityIcon = getPriorityIcon(announcement.priority);

          return (
            <motion.div
              key={announcement.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <div
                  className={`border-l-4 pl-6 ${
                    getPriorityColor(announcement.priority).includes("red")
                      ? "border-red-500"
                      : getPriorityColor(announcement.priority).includes(
                          "yellow"
                        )
                      ? "border-yellow-500"
                      : "border-green-500"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <div
                          className={`p-2 rounded-lg ${getPriorityColor(
                            announcement.priority
                          )}`}
                        >
                          <PriorityIcon className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-800">
                            {announcement.title}
                          </h3>
                          <div className="flex items-center space-x-3 mt-1">
                            <div className="flex items-center text-sm text-gray-600">
                              <Calendar className="w-4 h-4 mr-1" />
                              {new Date(announcement.date).toLocaleDateString()}
                            </div>
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(
                                announcement.type
                              )}`}
                            >
                              {announcement.type}
                            </span>
                          </div>
                        </div>
                      </div>

                      <p className="text-gray-700 leading-relaxed">
                        {announcement.content}
                      </p>
                    </div>

                    <div className="ml-6">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(
                          announcement.priority
                        )}`}
                      >
                        {announcement.priority} priority
                      </span>
                    </div>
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

export default StudentAnnouncements;
