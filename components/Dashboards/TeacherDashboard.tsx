"use client"

import React from 'react';
import { motion } from 'framer-motion';
import { Users, BookOpen, Calendar, TrendingUp, Clock, FileText, Bell, CheckCircle } from 'lucide-react';
import Card from '../ui/Card';
import MetricCard from '../ui/MetricCard';
import { useAuth } from '../../contexts/AuthContext';

const TeacherDashboard: React.FC = () => {
  const { user } = useAuth();

  const todayClasses = [
    { class: 'Class 10-A', subject: 'Mathematics', time: '09:00 AM', students: 35 },
    { class: 'Class 10-B', subject: 'Mathematics', time: '11:00 AM', students: 32 },
    { class: 'Class 9-A', subject: 'Algebra', time: '02:00 PM', students: 28 }
  ];

  const pendingTasks = [
    { task: 'Grade Math Test Papers', priority: 'high', dueDate: '2024-02-15' },
    { task: 'Prepare Lesson Plan', priority: 'medium', dueDate: '2024-02-16' },
    { task: 'Update Attendance Records', priority: 'low', dueDate: '2024-02-18' }
  ];

  const recentActivities = [
    { activity: 'Submitted grades for Class 10-A', time: '2 hours ago' },
    { activity: 'Created new assignment for Class 9-B', time: '4 hours ago' },
    { activity: 'Updated lesson plan for next week', time: '1 day ago' }
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center sm:text-left"
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
          Good morning, {user?.name?.split(' ')[0]}! 🌟
        </h1>
        <p className="text-gray-600">Ready to inspire young minds today?</p>
      </motion.div>

      {/* Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
      >
        <MetricCard
          title="Total Students"
          value="156"
          icon={Users}
          color="blue"
          trend={{ value: 8, isPositive: true }}
        />
        <MetricCard
          title="Classes Today"
          value="5"
          icon={BookOpen}
          color="green"
        />
        <MetricCard
          title="Avg Attendance"
          value="92%"
          icon={Calendar}
          color="purple"
          trend={{ value: 3, isPositive: true }}
        />
        <MetricCard
          title="Pending Tasks"
          value="7"
          icon={Clock}
          color="yellow"
        />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Classes */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card title="Today's Classes" subtitle="Your teaching schedule for today">
            <div className="space-y-4">
              {todayClasses.map((class_, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">{class_.class}</h4>
                      <p className="text-sm text-gray-600">{class_.subject} • {class_.students} students</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">{class_.time}</p>
                    <p className="text-sm text-gray-500">Today</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          <Card title="Quick Actions">
            <div className="space-y-3">
              <button className="w-full flex items-center space-x-3 p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                <Calendar className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-700">Mark Attendance</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
                <FileText className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-gray-700">Create Assignment</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
                <TrendingUp className="w-5 h-5 text-purple-600" />
                <span className="text-sm font-medium text-gray-700">View Performance</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors">
                <Bell className="w-5 h-5 text-yellow-600" />
                <span className="text-sm font-medium text-gray-700">Send Announcement</span>
              </button>
            </div>
          </Card>

          <Card title="Class Performance">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Class 10-A</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                  <span className="text-sm font-semibold text-gray-800">85%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Class 10-B</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '78%' }}></div>
                  </div>
                  <span className="text-sm font-semibold text-gray-800">78%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Class 9-A</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                  </div>
                  <span className="text-sm font-semibold text-gray-800">92%</span>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Tasks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card title="Pending Tasks" subtitle="Tasks that need your attention">
            <div className="space-y-3">
              {pendingTasks.map((task, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      task.priority === 'high' ? 'bg-red-500' :
                      task.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                    }`}></div>
                    <div>
                      <h5 className="font-medium text-gray-800 text-sm">{task.task}</h5>
                      <p className="text-xs text-gray-500">Due: {task.dueDate}</p>
                    </div>
                  </div>
                  <CheckCircle className="w-5 h-5 text-gray-400 hover:text-green-500 cursor-pointer transition-colors" />
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Recent Activities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card title="Recent Activities" subtitle="Your recent actions and updates">
            <div className="space-y-3">
              {recentActivities.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg"
                >
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <p className="text-sm text-gray-800">{activity.activity}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
