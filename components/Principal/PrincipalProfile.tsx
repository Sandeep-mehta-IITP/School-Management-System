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

const PrincipalProfile: React.FC = () => {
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
        { label: "Position", value: "Principal", icon: Award },
        {
          label: "Qualification",
          value: user?.qualification,
          icon: GraduationCap,
        },
        { label: "Experience", value: user?.experience, icon: Calendar },
        {
          label: "Joining Date",
          value: new Date(user?.joiningDate).toLocaleDateString(),
          icon: Calendar,
        },
      ],
    },
  ];

  const achievements = [
    {
      title: "Excellence in Education Award",
      year: "2023",
      organization: "State Education Board",
    },
    {
      title: "Best Principal Award",
      year: "2022",
      organization: "District Education Office",
    },
    {
      title: "Leadership Excellence",
      year: "2021",
      organization: "Educational Leadership Council",
    },
    {
      title: "School Improvement Award",
      year: "2020",
      organization: "Ministry of Education",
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
          Principal Profile
        </h1>
        <p className="text-gray-600">
          Manage your professional information and achievements
        </p>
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
                className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-purple-200"
              />
              <h3 className="text-xl font-semibold text-gray-800 mb-1">
                {user?.name}
              </h3>
              <p className="text-purple-600 font-medium">Principal</p>
              <p className="text-gray-600">{user?.qualification}</p>
              <p className="text-sm text-gray-500 mt-2">
                {user?.experience} Experience
              </p>

              <div className="mt-4 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                <h4 className="font-semibold text-purple-800 mb-2">
                  Leadership Stats
                </h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-center">
                    <div className="font-bold text-purple-700">15+</div>
                    <div className="text-purple-600">Years Leading</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-purple-700">1250+</div>
                    <div className="text-purple-600">Students</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-purple-700">85+</div>
                    <div className="text-purple-600">Teachers</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-purple-700">95%</div>
                    <div className="text-purple-600">Success Rate</div>
                  </div>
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
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center">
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

      {/* Achievements Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card
          title="Awards & Achievements"
          subtitle="Recognition for excellence in educational leadership"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="flex items-center space-x-4 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200 hover:shadow-md transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">
                    {achievement.title}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {achievement.organization}
                  </p>
                  <p className="text-xs text-yellow-600 font-medium">
                    {achievement.year}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default PrincipalProfile;
