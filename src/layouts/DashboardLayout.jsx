import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { useState } from "react";
import TaskModel from "../components/TaskModel";

function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-app">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 pt-5">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
