"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, TrendingUp, Download, BarChart3 } from "lucide-react";
import Card from "../ui/Card";
import MetricCard from "../ui/MetricCard";
import { examResults } from "../../data/dummyData";

const StudentResults: React.FC = () => {
  const currentResult = examResults[0];

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "A+":
        return "text-green-600 bg-green-100";
      case "A":
        return "text-blue-600 bg-blue-100";
      case "B+":
        return "text-yellow-600 bg-yellow-100";
      case "B":
        return "text-orange-600 bg-orange-100";
      default:
        return "text-red-600 bg-red-100";
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Exam Results</h1>
        <p className="text-gray-600">
          View your academic performance and grades
        </p>
      </motion.div>

      {/* Result Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <MetricCard
          title="Overall Percentage"
          value={`${currentResult.overall.percentage}%`}
          icon={BarChart3}
          color="blue"
          trend={{ value: 3, isPositive: true }}
        />
        <MetricCard
          title="Overall Grade"
          value={currentResult.overall.grade}
          icon={Award}
          color="green"
        />
        <MetricCard
          title="Class Rank"
          value={`#${currentResult.overall.rank}`}
          icon={TrendingUp}
          color="purple"
        />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Subject-wise Results */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2"
        >
          <Card
            title={`${currentResult.exam} Results`}
            action={
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Download className="w-4 h-4" />
                <span>Download Marksheet</span>
              </button>
            }
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-800">
                      Subject
                    </th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-800">
                      Marks Obtained
                    </th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-800">
                      Total Marks
                    </th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-800">
                      Percentage
                    </th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-800">
                      Grade
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {currentResult.subjects.map((subject, index) => {
                    const percentage = (subject.marks / subject.total) * 100;
                    return (
                      <motion.tr
                        key={subject.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        className="border-b border-gray-100 hover:bg-gray-50"
                      >
                        <td className="py-4 px-4 font-medium text-gray-800">
                          {subject.name}
                        </td>
                        <td className="py-4 px-4 text-center text-gray-700">
                          {subject.marks}
                        </td>
                        <td className="py-4 px-4 text-center text-gray-700">
                          {subject.total}
                        </td>
                        <td className="py-4 px-4 text-center text-gray-700">
                          {percentage.toFixed(1)}%
                        </td>
                        <td className="py-4 px-4 text-center">
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-medium ${getGradeColor(
                              subject.grade
                            )}`}
                          >
                            {subject.grade}
                          </span>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </motion.div>

        {/* Performance Analysis */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-6"
        >
          <Card title="Performance Analysis">
            <div className="space-y-4">
              <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                <div className="text-3xl font-bold text-blue-600 mb-1">
                  {currentResult.overall.percentage}%
                </div>
                <div className="text-sm text-blue-700">Overall Score</div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Highest Score</span>
                  <span className="font-semibold text-gray-800">
                    {Math.max(...currentResult.subjects.map((s) => s.marks))}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Lowest Score</span>
                  <span className="font-semibold text-gray-800">
                    {Math.min(...currentResult.subjects.map((s) => s.marks))}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Average Score</span>
                  <span className="font-semibold text-gray-800">
                    {(
                      currentResult.subjects.reduce(
                        (sum, s) => sum + s.marks,
                        0
                      ) / currentResult.subjects.length
                    ).toFixed(1)}
                  </span>
                </div>
              </div>
            </div>
          </Card>

          <Card title="Grade Distribution">
            <div className="space-y-3">
              {["A+", "A", "B+", "B", "C"].map((grade) => {
                const count = currentResult.subjects.filter(
                  (s) => s.grade === grade
                ).length;
                const percentage =
                  (count / currentResult.subjects.length) * 100;

                return (
                  <div key={grade} className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700">
                        Grade {grade}
                      </span>
                      <span className="text-sm text-gray-600">
                        {count} subjects
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className={`h-2 rounded-full ${
                          getGradeColor(grade).includes("green")
                            ? "bg-green-500"
                            : getGradeColor(grade).includes("blue")
                            ? "bg-blue-500"
                            : getGradeColor(grade).includes("yellow")
                            ? "bg-yellow-500"
                            : "bg-orange-500"
                        }`}
                      ></motion.div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default StudentResults;
