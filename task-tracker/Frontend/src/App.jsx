import React, { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Layout from "./components/Layout";
import TasksPage from "./components/TasksPage";
import SearchPage from "./pages/SearchPage";
import { getToken } from "./utils/auth";
import { redirectToTodoPage } from "./utils/redirectToTodoPage.js";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ProtectedRoute = ({ children }) => {
  const token = getToken();
  if (!token) {
    return <Navigate to="/" replace />;
  }
  return children;
};
const PublicRoute = ({ children }) => {
  const token = getToken();

  if (token) {
    return <Navigate to="/todo" replace />;
  }
  return children;
};

const TodoRedirect = () => {
  const navigate = useNavigate();

  useEffect(() => {
    redirectToTodoPage(navigate);
  }, [navigate]);

  return null;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicRoute><Login /></PublicRoute>}/>
        <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>}/>
        <Route path="/todo" element={<ProtectedRoute><TodoRedirect /></ProtectedRoute>}/>
        <Route path="/dashboard" element={<ProtectedRoute><Layout>
          <Dashboard/> </Layout></ProtectedRoute>}/>
        <Route path="/tasks/:id" element={<ProtectedRoute><Layout><TasksPage /></Layout></ProtectedRoute>}/>
        <Route path="/search" element={<ProtectedRoute><Layout><SearchPage /></Layout></ProtectedRoute>}/>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
     <ToastContainer position="top-right" autoClose={2500} />
    </BrowserRouter>
  );
}

export default App;
