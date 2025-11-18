import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import StoreList from "./pages/StoreList";
import AdminDashboard from "./pages/AdminDashboard";
import { getToken } from "./utils/auth";

function PrivateRoute({ children }) {
  const token = getToken();
  return token
    ? children
    : React.createElement(Navigate, { to: "/login", replace: true });
}

export default function App() {
  return React.createElement(
    Routes,
    null,
    React.createElement(Route, {
      path: "/",
      element: React.createElement(Navigate, { to: "/stores" }),
    }),
    React.createElement(Route, {
      path: "/login",
      element: React.createElement(Login),
    }),
    React.createElement(Route, {
      path: "/signup",
      element: React.createElement(Signup),
    }),
    React.createElement(Route, {
      path: "/stores",
      element: React.createElement(
        PrivateRoute,
        null,
        React.createElement(StoreList)
      ),
    }),
    React.createElement(Route, {
      path: "/admin",
      element: React.createElement(
        PrivateRoute,
        null,
        React.createElement(AdminDashboard)
      ),
    })
  );
}
