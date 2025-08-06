"use client"

import React from 'react';
import { motion } from 'framer-motion';
import { Users, Shield, Server, Activity, AlertTriangle, CheckCircle, TrendingUp, Database, Settings, Bell } from 'lucide-react';
import Card from '../ui/Card';
import MetricCard from '../ui/MetricCard';
import { useAuth } from '../../contexts/AuthContext';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();

  const systemAlerts = [
    { type: 'Security', message: 'Failed login attempts detected', severity: 'high', time: '5 min ago' },
    { type: 'Performance', message: 'Database query optimization needed', severity: 'medium', time: '1 hour ago' },
    { type: 'Backup', message: 'Daily backup completed successfully', severity: 'low', time: '2 hours ago' }
  ];

  const userActivity = [
    { action: 'New student registration', user: 'John Doe', time: '10 min ago' },
    { action: 'Teacher profile updated', user: 'Jane Smith', time: '25 min ago' },
    { action: 'Grade submission', user: 'Mike Johnson', time: '1 hour ago' }
  ];

  const systemHealth = [
    { component: 'Database', status: 'healthy', uptime: '99.9%' },
    { component: 'API Server', status: 'healthy', uptime: '99.8%' },
    { component: 'File Storage', status: 'warning', uptime: '98.5%' },
    { component: 'Email Service', status: 'healthy', uptime: '99.7%' }
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center sm:text-left"
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
          System Administration 🔧
        </h1>
        <p className="text-gray-600">Monitor and manage the school management system</p>
      </motion.div>

      {/* Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
      >
        <MetricCard
          title="Total Users"
          value="1,456"
          icon={Users}
          color="blue"
          trend={{ value: 12, isPositive: true }}
        />
        <MetricCard
          title="Active Sessions"
          value="234"
          icon={Activity}
          color="green"
        />
        <MetricCard
          title="System Uptime"
          value="99.9%"
          icon={Server}
          color="purple"
          trend={{ value: 0.1, isPositive: true }}
        />
        <MetricCard
          title="Security Alerts"
          value="3"
          icon={Shield}
          color="red"
        />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* System Health */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card title="System Health" subtitle="Monitor system components and performance">
            <div className="space-y-4">
              {systemHealth.map((component, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border border-gray-200"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${
                      component.status === 'healthy' ? 'bg-green-500' :
                      component.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                    }`}></div>
                    <div>
                      <h4 className="font-semibold text-gray-800">{component.component}</h4>
                      <p className="text-sm text-gray-600 capitalize">{component.status}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-800">{component.uptime}</p>
                    <p className="text-sm text-gray-500">Uptime</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
              <h4 className="font-semibold text-blue-800 mb-3">Resource Usage</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-600">CPU Usage</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-blue-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                    </div>
                    <span className="text-sm font-semibold text-blue-800">65%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-600">Memory Usage</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-blue-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '78%' }}></div>
                    </div>
                    <span className="text-sm font-semibold text-blue-800">78%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-600">Storage Usage</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-blue-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                    </div>
                    <span className="text-sm font-semibold text-blue-800">45%</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Quick Actions & Alerts */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          <Card title="Quick Actions">
            <div className="space-y-3">
              <button className="w-full flex items-center space-x-3 p-3 bg-red-50 hover:bg-red-100 rounded-lg transition-colors">
                <Users className="w-5 h-5 text-red-600" />
                <span className="text-sm font-medium text-gray-700">Manage Users</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                <Shield className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-700">Security Settings</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
                <Database className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-gray-700">Database Backup</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
                <Settings className="w-5 h-5 text-purple-600" />
                <span className="text-sm font-medium text-gray-700">System Settings</span>
              </button>
            </div>
          </Card>

          <Card title="System Alerts">
            <div className="space-y-3">
              {systemAlerts.map((alert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-2">
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        alert.severity === 'high' ? 'bg-red-500' :
                        alert.severity === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                      }`}></div>
                      <div>
                        <h5 className="font-medium text-gray-800 text-sm">{alert.type}</h5>
                        <p className="text-xs text-gray-600 mt-1">{alert.message}</p>
                        <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* User Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card title="Recent User Activity" subtitle="Latest system activities and user actions">
          <div className="space-y-3">
            {userActivity.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border border-gray-200"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                    <Activity className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 text-sm">{activity.action}</h4>
                    <p className="text-sm text-gray-600">by {activity.user}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">{activity.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default AdminDashboard;
