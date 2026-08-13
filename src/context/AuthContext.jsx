import React, { useState, createContext, useContext } from "react";
import { toast, ToastContainer } from "react-toastify";

export const authContextData = createContext();

export const useAuth = () => useContext(authContextData);

const AuthContext = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("currentUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const registerUser = (newUser) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const alreadyExist = users.find((u) => u.email === newUser.email);

    if (alreadyExist) {
      return {
        success: false,
        message: "User Already Exists",
      };
    }

    const updatedUsers = [...users, newUser];
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    return {
      success: true,
      message: "User registered successfully",
    };
  };

  const loginUser = (loginData) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find((u) => u.email === loginData.email);

    if (!foundUser || foundUser.password !== loginData.password) {
      return { success: false, message: "Invalid email or password!" };
    }

    if (foundUser.role !== loginData.role) {
      return {
        success: false,
        message: `Invalid role`,
      };
    }

    setUser(foundUser);
    localStorage.setItem("currentUser", JSON.stringify(foundUser));

    return { success: true, message: "Login Successful!", user: foundUser };
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
  };

  return (
    <authContextData.Provider
      value={{
        user,
        registerUser,
        loginUser,
        logoutUser,
      }}
    >
      {children}
    </authContextData.Provider>
  );
};

export default AuthContext;
