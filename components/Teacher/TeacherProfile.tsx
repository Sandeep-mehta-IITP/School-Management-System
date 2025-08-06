"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  GraduationCap,
  Award,
  Briefcase,
} from "lucide-react";
import Card from "../ui/Card";
import { useAuth } from "../../contexts/AuthContext";

const TeacherProfile: React.FC = () => {
  const { user } = useAuth();

  const profileSections = [
    {
      title: "Personal Information",
      items: [
        { label: "Full Name", value: user?.name, icon: User },
        { label: "Email", value: user?.email, icon: Mail },
        { label: "Phone", value: user?.phone, icon: Phone },
        { label: "Address", value: user?.address, icon: MapPin },
        { label: "Employee ID", value: user?.employeeId, icon: Briefcase },
      ],
    },
    {
      title: "Professional Information",
      items: [
        { label: "Designation", value: user?.designation, icon: Award },
        { label: "Department", value: user?.department, icon: GraduationCap },
        { label: "Experience", value: user?.experience, icon: Calendar },
        {
          label: "Qualification",
          value: user?.qualification,
          icon: GraduationCap,
        },
        {
          label: "Joining Date",
          value: new Date(user?.joiningDate).toLocaleDateString(),
          icon: Calendar,
        },
        { label: "Salary", value: user?.salary, icon: Briefcase },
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
          Teacher Profile
        </h1>
        <p className="text-gray-600">Manage your professional information</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Picture Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card title="Profile Overview">
            <div className="text-center">
              <motion.img
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3 }}
                src={user?.avatar || "/placeholder.svg"}
                alt={user?.name}
                className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-green-200"
              />
              <h3 className="text-xl font-semibold text-gray-800 mb-1">
                {user?.name}
              </h3>
              <p className="text-green-600 font-medium">{user?.designation}</p>
              <p className="text-gray-600">{user?.department} Department</p>
              <p className="text-sm text-gray-500 mt-2">
                {user?.experience} Experience
              </p>

              <div className="mt-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                <h4 className="font-semibold text-green-800 mb-2">
                  Teaching Subjects
                </h4>
                <div className="flex flex-wrap gap-2">
                  {user?.subjects?.map((subject: string, index: number) => (
                    <motion.span
                      key={subject}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium"
                    >
                      {subject}
                    </motion.span>
                  ))}
                </div>
              </div>

              <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2">
                  Assigned Classes
                </h4>
                <div className="space-y-1">
                  {user?.classes?.map((className: string, index: number) => (
                    <motion.div
                      key={className}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="text-sm text-blue-700 font-medium"
                    >
                      {className}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Profile Information */}
        <div className="lg:col-span-2 space-y-6">
          {profileSections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <Card title={section.title}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {section.items.map((item, itemIndex) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={itemIndex}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 + itemIndex * 0.05 }}
                        className="flex items-center space-x-3 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg hover:shadow-md transition-all duration-300"
                      >
                        <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">{item.label}</p>
                          <p className="font-medium text-gray-800">
                            {item.value}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeacherProfile;
