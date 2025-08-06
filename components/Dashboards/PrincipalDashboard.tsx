"use client"

import React from 'react';
import { motion } from 'framer-motion';
import { Users, BookOpen, TrendingUp, DollarSign, Calendar, Award, Bell, FileText } from 'lucide-react';
import Card from '../UI/Card';
import MetricCard from '../UI/MetricCard';
import { useAuth } from '../../contexts/AuthContext';

const PrincipalDashboard: React.FC = () => {
  const { user } = useAuth();

  const pendingApprovals = [
    { type: 'Leave Request', from: 'John Smith (Teacher)', date: '2024-02-15', priority: 'medium' },
    { type: 'Budget Approval', from: 'Finance Department', date: '2024-02-16', priority: 'high' },
    { type: 'Event Permission', from: 'Student Council', date: '2024-02-18', priority: 'low' }
  ];

  const upcomingEvents = [
    { event: 'Parent-Teacher Meeting', date: '2024-02-20', time: '10:00 AM' },
    { event: 'Science Fair', date: '2024-02-25', time: '09:00 AM' },
    { event: 'Sports Day', date: '2024-03-01', time: '08:00 AM' }
  ];

  const schoolStats = [
    { label: 'Total Students', value: '1,245', change: '+8%' },
    { label: 'Total Teachers', value: '85', change: '+5%' },
    { label: 'Pass Rate', value: '94%', change: '+2%' },
    { label: 'Attendance', value: '91%', change: '+3%' }
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center sm:text-left"
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
          Welcome, Principal {user?.name?.split(' ')[0]}! 🎓
        </h1>
        <p className="text-gray-600">Leading excellence in education</p>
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
          value="1,245"
          icon={Users}
          color="blue"
          trend={{ value: 8, isPositive: true }}
        />
        <MetricCard
          title="Total Teachers"
          value="85"
          icon={BookOpen}
          color="green"
          trend={{ value: 5, isPositive: true }}
        />
        <MetricCard
          title="School Revenue"
          value="$2.4M"
          icon={DollarSign}
          color="purple"
          trend={{ value: 12, isPositive: true }}
        />
        <MetricCard
          title="Pass Rate"
          value="94%"
          icon={Award}
          color="yellow"
          trend={{ value: 2, isPositive: true }}
        />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* School Overview */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card title="School Performance Overview" subtitle="Key metrics and trends">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {schoolStats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-purple-600 font-medium">{stat.label}</p>
                      <p className="text-2xl font-bold text-purple-800 mt-1">{stat.value}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-medium text-green-600">{stat.change}</span>
                      <p className="text-xs text-gray-500">vs last month</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
              <h4 className="font-semibold text-blue-800 mb-3">Academic Performance Trend</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-600">Mathematics</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-blue-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '88%' }}></div>
                    </div>
                    <span className="text-sm font-semibold text-blue-800">88%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-600">Science</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-blue-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                    </div>
                    <span className="text-sm font-semibold text-blue-800">92%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-600">English</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-blue-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                    <span className="text-sm font-semibold text-blue-800">85%</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Quick Actions & Notifications */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          <Card title="Quick Actions">
            <div className="space-y-3">
              <button className="w-full flex items-center space-x-3 p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
                <FileText className="w-5 h-5 text-purple-600" />
                <span className="text-sm font-medium text-gray-700">Generate Report</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                <Bell className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-700">Send Circular</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
                <Users className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-gray-700">Staff Meeting</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors">
                <Calendar className="w-5 h-5 text-yellow-600" />
                <span className="text-sm font-medium text-gray-700">Schedule Event</span>
              </button>
            </div>
          </Card>

          <Card title="Pending Approvals">
            <div className="space-y-3">
              {pendingApprovals.map((approval, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h5 className="font-medium text-gray-800 text-sm">{approval.type}</h5>
                      <p className="text-xs text-gray-600 mt-1">{approval.from}</p>
                      <p className="text-xs text-gray-500">{approval.date}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      approval.priority === 'high' ? 'bg-red-100 text-red-800' :
                      approval.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {approval.priority}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Upcoming Events */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card title="Upcoming Events" subtitle="Important dates and activities">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border border-indigo-200 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 text-sm">{event.event}</h4>
                    <p className="text-xs text-gray-600">{event.date} at {event.time}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default PrincipalDashboard;
