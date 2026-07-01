import React, { createContext, useContext, useState, useEffect } from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
}

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("siteforge_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (email: string, password: string): boolean => {
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem("siteforge_users") || "[]");
    const foundUser = users.find(
      (u: any) => u.email === email && u.password === password
    );

    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem("siteforge_user", JSON.stringify(foundUser));
      return true;
    }
    return false;
  };

  const register = (name: string, email: string, password: string): boolean => {
    const users = JSON.parse(localStorage.getItem("siteforge_users") || "[]");

    // Check if email already exists
    if (users.some((u: any) => u.email === email)) {
      return false;
    }

    // Create new user
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      role: "user",
    };

    // Store password (in real app, this would be hashed on server)
    const userWithPassword = { ...newUser, password };
    users.push(userWithPassword);

    localStorage.setItem("siteforge_users", JSON.stringify(users));
    setUser(newUser);
    localStorage.setItem("siteforge_user", JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("siteforge_user");
  };

  // Initialize admin users if not exists
  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("siteforge_users") || "[]");
    const adminUsers = [
      {
        id: "admin-1",
        name: "Admin",
        email: "admin@seusite.com",
        password: "admin123",
        role: "admin",
      },
      {
        id: "admin-2",
        name: "Prado Arthenrique",
        email: "pradoarthhenrique@gmail.com",
        password: "arthdavi",
        role: "admin",
      },
    ];

    let updated = false;
    adminUsers.forEach((adminUser) => {
      if (!users.some((u: any) => u.email === adminUser.email)) {
        users.push(adminUser);
        updated = true;
      }
    });

    if (updated) {
      localStorage.setItem("siteforge_users", JSON.stringify(users));
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        isAdmin: user?.role === "admin",
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
