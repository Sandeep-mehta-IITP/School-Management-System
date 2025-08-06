"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface User {
  id: number;
  name: string;
  email: string;
  role: "student" | "teacher" | "principal" | "admin";
  avatar?: string;
  class?: string;
  section?: string;
  rollNo?: string;
  employeeId?: string;
  department?: string;
  subjects?: string[];
  phone?: string;
  address?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check for stored user data
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setLoading(true);

    // Mock authentication - replace with real API call
    const mockUsers: User[] = [
      {
        id: 1,
        name: "John Smith",
        email: "student@school.com",
        role: "student",
        class: "10th",
        section: "A",
        rollNo: "2024001",
        phone: "+1234567890",
        address: "123 Main St, City",
        avatar: "/placeholder.svg?height=100&width=100",
      },
      {
        id: 2,
        name: "Sarah Johnson",
        email: "teacher@school.com",
        role: "teacher",
        employeeId: "T001",
        department: "Mathematics",
        subjects: ["Mathematics", "Algebra", "Geometry"],
        phone: "+1234567891",
        address: "456 Oak Ave, City",
        avatar: "/placeholder.svg?height=100&width=100",
      },
      {
        id: 3,
        name: "Dr. Michael Brown",
        email: "principal@school.com",
        role: "principal",
        employeeId: "P001",
        department: "Administration",
        phone: "+1234567892",
        address: "789 Pine St, City",
        avatar: "/placeholder.svg?height=100&width=100",
      },
      {
        id: 4,
        name: "Admin User",
        email: "admin@school.com",
        role: "admin",
        employeeId: "A001",
        department: "IT",
        phone: "+1234567893",
        address: "321 Elm St, City",
        avatar: "/placeholder.svg?height=100&width=100",
      },
    ];

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const foundUser = mockUsers.find((u) => u.email === email);

    if (foundUser && password === "password") {
      setUser(foundUser);
      localStorage.setItem("user", JSON.stringify(foundUser));
      setLoading(false);
      return true;
    }

    setLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    router.push("/");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
