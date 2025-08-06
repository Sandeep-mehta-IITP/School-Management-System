"use client"

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, BookOpen, TrendingUp, Clock, Bell, Award, Users, FileText } from 'lucide-react';
import Card from '../ui/Card';
import MetricCard from '../ui/MetricCard';
import { useAuth } from '../../contexts/AuthContext';

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();

  const upcomingClasses = [
    { subject: 'Mathematics', time: '09:00 AM', teacher: 'Ms. Johnson', room: '101' },
    { subject: 'Physics', time: '10:30 AM', teacher: 'Mr. Smith', room: '201' },
    { subject: 'Chemistry', time: '02:00 PM', teacher: 'Dr. Brown', room: '301' }
  ];

  const recentAssignments = [
    { title: 'Math Assignment 5', subject: 'Mathematics', dueDate: '2024-02-15', status: 'pending' },
    { title: 'Physics Lab Report', subject: 'Physics', dueDate: '2024-02-18', status: 'submitted' },
    { title: 'Chemistry Quiz', subject: 'Chemistry', dueDate: '2024-02-20', status: 'pending' }
  ];

  const announcements = [
    { title: 'Mid-term Exam Schedule', date: '2024-02-10', priority: 'high' },
    { title: 'Sports Day Registration', date: '2024-02-12', priority: 'medium' },
    { title: 'Library Hours Update', date: '2024-02-14', priority: 'low' }
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center sm:text-left"
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
          Welcome back, {user?.name?.split(' ')[0]}! 👋
        </h1>
        <p className="text-gray-600">Here's what's happening in your academic journey</p>
      </motion.div>

      {/* Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
      >
        <MetricCard
          title="Overall Grade"
          value="A-"
          icon={Award}
          color="green"
          trend={{ value: 5, isPositive: true }}
        />
        <MetricCard
          title="Attendance"
          value="94%"
          icon={Calendar}
          color="blue"
          trend={{ value: 2, isPositive: true }}
        />
        <MetricCard
          title="Assignments"
          value="12/15"
          icon={FileText}
          color="yellow"
        />
        <MetricCard
          title="Upcoming Tests"
          value="3"
          icon={Clock}
          color="red"
        />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card title="Today's Schedule" subtitle="Your classes for today">
            <div className="space-y-4">
              {upcomingClasses.map((class_, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">{class_.subject}</h4>
                      <p className="text-sm text-gray-600">{class_.teacher} • Room {class_.room}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-blue-600">{class_.time}</p>
                    <p className="text-sm text-gray-500">Today</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          <Card title="Quick Stats">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium text-gray-700">GPA</span>
                </div>
                <span className="font-bold text-green-600">3.8</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Users className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-medium text-gray-700">Class Rank</span>
                </div>
                <span className="font-bold text-blue-600">#5</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Award className="w-5 h-5 text-purple-600" />
                  <span className="text-sm font-medium text-gray-700">Credits</span>
                </div>
                <span className="font-bold text-purple-600">24/30</span>
              </div>
            </div>
          </Card>

          <Card title="Recent Announcements">
            <div className="space-y-3">
              {announcements.slice(0, 3).map((announcement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <h5 className="font-medium text-gray-800 text-sm">{announcement.title}</h5>
                  <p className="text-xs text-gray-500 mt-1">{announcement.date}</p>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Recent Assignments */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card title="Recent Assignments" subtitle="Your latest assignments and their status">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentAssignments.map((assignment, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold text-gray-800 text-sm">{assignment.title}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    assignment.status === 'submitted' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {assignment.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{assignment.subject}</p>
                <p className="text-xs text-gray-500">Due: {assignment.dueDate}</p>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default StudentDashboard;
