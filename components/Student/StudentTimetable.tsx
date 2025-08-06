"use client";

import React from "react";
import { motion } from "framer-motion";
import { Clock, MapPin, User } from "lucide-react";
import Card from "../ui/Card";
import { timetable } from "../../data/dummyData";

const StudentTimetable: React.FC = () => {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  // Extended timetable for all days
  const fullTimetable = [
    ...timetable,
    {
      day: "Wednesday",
      periods: [
        {
          time: "9:00-10:00",
          subject: "Biology",
          teacher: "Mark Wilson",
          room: "302",
        },
        {
          time: "10:00-11:00",
          subject: "Chemistry",
          teacher: "Emily Davis",
          room: "301",
        },
        {
          time: "11:30-12:30",
          subject: "Mathematics",
          teacher: "Sarah Williams",
          room: "101",
        },
        {
          time: "12:30-1:30",
          subject: "Physics",
          teacher: "John Smith",
          room: "201",
        },
        {
          time: "2:30-3:30",
          subject: "English",
          teacher: "Lisa Anderson",
          room: "102",
        },
      ],
    },
    {
      day: "Thursday",
      periods: [
        {
          time: "9:00-10:00",
          subject: "History",
          teacher: "David Miller",
          room: "103",
        },
        {
          time: "10:00-11:00",
          subject: "English",
          teacher: "Lisa Anderson",
          room: "102",
        },
        {
          time: "11:30-12:30",
          subject: "Physics",
          teacher: "John Smith",
          room: "201",
        },
        {
          time: "12:30-1:30",
          subject: "Mathematics",
          teacher: "Sarah Williams",
          room: "101",
        },
        {
          time: "2:30-3:30",
          subject: "Chemistry",
          teacher: "Emily Davis",
          room: "301",
        },
      ],
    },
    {
      day: "Friday",
      periods: [
        {
          time: "9:00-10:00",
          subject: "Mathematics",
          teacher: "Sarah Williams",
          room: "101",
        },
        {
          time: "10:00-11:00",
          subject: "Biology",
          teacher: "Mark Wilson",
          room: "302",
        },
        {
          time: "11:30-12:30",
          subject: "English",
          teacher: "Lisa Anderson",
          room: "102",
        },
        {
          time: "12:30-1:30",
          subject: "History",
          teacher: "David Miller",
          room: "103",
        },
        {
          time: "2:30-3:30",
          subject: "Physics",
          teacher: "John Smith",
          room: "201",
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
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Class Timetable
        </h1>
        <p className="text-gray-600">Your weekly class schedule</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-800">
                    Time
                  </th>
                  {days.map((day) => (
                    <th
                      key={day}
                      className="text-center py-3 px-4 font-semibold text-gray-800 min-w-[150px]"
                    >
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  "9:00-10:00",
                  "10:00-11:00",
                  "11:30-12:30",
                  "12:30-1:30",
                  "2:30-3:30",
                ].map((timeSlot, timeIndex) => (
                  <tr key={timeSlot} className="border-b border-gray-100">
                    <td className="py-4 px-4 font-medium text-gray-700 bg-gray-50">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span>{timeSlot}</span>
                      </div>
                    </td>
                    {days.map((day) => {
                      const daySchedule = fullTimetable.find(
                        (d) => d.day === day
                      );
                      const period = daySchedule?.periods[timeIndex];

                      return (
                        <td key={`${day}-${timeSlot}`} className="py-4 px-4">
                          {period ? (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: timeIndex * 0.1 }}
                              className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-3 hover:shadow-md transition-shadow"
                            >
                              <h4 className="font-semibold text-blue-800 text-sm mb-1">
                                {period.subject}
                              </h4>
                              <div className="space-y-1">
                                <div className="flex items-center text-xs text-gray-600">
                                  <User className="w-3 h-3 mr-1" />
                                  {period.teacher}
                                </div>
                                <div className="flex items-center text-xs text-gray-600">
                                  <MapPin className="w-3 h-3 mr-1" />
                                  Room {period.room}
                                </div>
                              </div>
                            </motion.div>
                          ) : (
                            <div className="text-center text-gray-400 text-sm">
                              -
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>

      {/* Break Times */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card title="Break Times">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-3 p-4 bg-green-50 border border-green-200 rounded-lg">
              <Clock className="w-8 h-8 text-green-600" />
              <div>
                <h4 className="font-semibold text-green-800">Morning Break</h4>
                <p className="text-sm text-green-600">11:00 AM - 11:30 AM</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <Clock className="w-8 h-8 text-orange-600" />
              <div>
                <h4 className="font-semibold text-orange-800">Lunch Break</h4>
                <p className="text-sm text-orange-600">1:30 PM - 2:30 PM</p>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default StudentTimetable;
