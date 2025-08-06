"use client";

import React from "react";
import { motion } from "framer-motion";
import { User, Mail, Phone, Calendar, MapPin, Users } from "lucide-react";
import Card from "../ui/Card";
import { useAuth } from "../../contexts/AuthContext";

const StudentProfile: React.FC = () => {
  const { user } = useAuth();

  const profileSections = [
    {
      title: "Personal Information",
      items: [
        { label: "Full Name", value: user?.name, icon: User },
        { label: "Email", value: user?.email, icon: Mail },
        { label: "Phone", value: user?.phone, icon: Phone },
        {
          label: "Date of Birth",
          value: new Date(user?.dob).toLocaleDateString(),
          icon: Calendar,
        },
        { label: "Gender", value: user?.gender, icon: User },
        {
          label: "Address",
          value: user?.address || "123 Main St, City",
          icon: MapPin,
        },
      ],
    },
    {
      title: "Academic Information",
      items: [
        { label: "Roll Number", value: user?.rollNo, icon: User },
        { label: "Class", value: user?.class, icon: Users },
        { label: "Section", value: user?.section, icon: Users },
      ],
    },
    {
      title: "Parent/Guardian Information",
      items: [
        { label: "Name", value: user?.parent?.name, icon: User },
        {
          label: "Relation",
          value: user?.parent?.relation || "Father",
          icon: Users,
        },
        { label: "Phone", value: user?.parent?.phone, icon: Phone },
        { label: "Email", value: user?.parent?.email, icon: Mail },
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
          Student Profile
        </h1>
        <p className="text-gray-600">
          View and manage your personal information
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Picture Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card title="Profile Picture">
            <div className="text-center">
              <img
                src={user?.avatar || "/placeholder.svg"}
                alt={user?.name}
                className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-gray-200"
              />
              <h3 className="text-xl font-semibold text-gray-800 mb-1">
                {user?.name}
              </h3>
              <p className="text-gray-600">
                {user?.class} - Section {user?.section}
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Roll No: {user?.rollNo}
              </p>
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
                      <div
                        key={itemIndex}
                        className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Icon className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">{item.label}</p>
                          <p className="font-medium text-gray-800">
                            {item.value}
                          </p>
                        </div>
                      </div>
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

export default StudentProfile;
