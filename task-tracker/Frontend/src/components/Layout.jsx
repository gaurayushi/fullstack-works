import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import api from "../helpers/api";

const Layout = ({ children }) => {
  const [projects, setProjects] = useState([]);

  const fetchProjects = async () => {
    try {
      const res = await api.get("/projects");
      setProjects(res.data);
    } catch (err) {
      console.error("Error fetching projects", err);
    }
  };

  useEffect(() => {
    fetchProjects();

    const handleProjectUpdate = () => {
      fetchProjects();
    };

    window.addEventListener("project-updated", handleProjectUpdate);

    return () => {
      window.removeEventListener("project-updated", handleProjectUpdate);
    };
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar projects={projects} setProjects={setProjects} />

      <main className="flex min-w-0 flex-1 flex-col">
        <Navbar projects={projects} setProjects={setProjects} />

        <section className="flex-1 p-4 pb-24 sm:p-5 sm:pb-24 md:p-8">
          {React.isValidElement(children)
            ? React.cloneElement(children, { projects, setProjects })
            : children}
        </section>
      </main>
    </div>
  );
};

export default Layout;
