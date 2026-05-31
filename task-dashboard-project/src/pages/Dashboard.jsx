import { useState } from "react";

import DashboardStats from "../components/dashboard/DashboardStats";

import TaskForm from "../components/tasks/TaskForm";
import TaskTable from "../components/tasks/TaskTable";
import TaskFilters from "../components/tasks/TaskFilters";

import TeamForm from "../components/team/TeamForm";
import TeamTable from "../components/team/TeamTable";

import tasksData from "../data/tasks";
import membersData from "../data/members";

const Dashboard = () => {
  // Tasks State
  const [tasks, setTasks] = useState(tasksData);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState("");

  const [priorityFilter, setPriorityFilter] =
    useState("");

  const [isEditing, setIsEditing] =
    useState(false);

  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "High",
    status: "Pending",
    assignedUser: "",
    dueDate: "",
  });

  // Team Members State
  const [members, setMembers] =
    useState(membersData);

  const [memberForm, setMemberForm] =
    useState({
      name: "",
      email: "",
      role: "",
    });

  // Task Functions
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isEditing) {
      setTasks(
        tasks.map((task) =>
          task.id === editId
            ? {
                ...formData,
                id: editId,
              }
            : task
        )
      );

      setIsEditing(false);
      setEditId(null);
    } else {
      const newTask = {
        ...formData,
        id: Date.now(),
      };

      setTasks([...tasks, newTask]);
    }

    setFormData({
      title: "",
      description: "",
      priority: "High",
      status: "Pending",
      assignedUser: "",
      dueDate: "",
    });
  };

  const handleDelete = (id) => {
    setTasks(
      tasks.filter((task) => task.id !== id)
    );
  };

  const handleEdit = (task) => {
    setFormData(task);
    setEditId(task.id);
    setIsEditing(true);
  };

  // Team Functions (🔥 FIXED)
  const handleMemberChange = (e) => {
    setMemberForm({
      ...memberForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleMemberSubmit = (e) => {
    e.preventDefault();

    const newMember = {
      id: Date.now(),
      ...memberForm,
    };

    // ✅ FIX: functional update (important for real-time UI update)
    setMembers((prevMembers) => {
      return [...prevMembers, newMember];
    });

    setMemberForm({
      name: "",
      email: "",
      role: "",
    });
  };

  // Task Filters
  const filteredTasks = tasks.filter(
    (task) =>
      task.title
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      (statusFilter === "" ||
        task.status === statusFilter) &&
      (priorityFilter === "" ||
        task.priority === priorityFilter)
  );

  // Dashboard Statistics
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status !== "Completed"
  ).length;

  const totalMembers = members.length;

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      <h1 className="text-3xl font-bold mb-6">
        Dashboard
      </h1>

      {/* Dashboard Statistics */}
      <DashboardStats
        totalTasks={totalTasks}
        completedTasks={completedTasks}
        pendingTasks={pendingTasks}
        totalMembers={totalMembers}
      />

      {/* Task Management */}
      <div className="bg-white mt-8 p-6 rounded-xl shadow">

        <h2 className="text-2xl font-bold mb-4">
          Task Management
        </h2>

        <TaskForm
          formData={formData}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          isEditing={isEditing}
        />

        <div className="mt-8">
          <TaskFilters
            search={search}
            setSearch={setSearch}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            priorityFilter={priorityFilter}
            setPriorityFilter={
              setPriorityFilter
            }
          />
        </div>

        <TaskTable
          tasks={filteredTasks}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      </div>

      {/* Team Members */}
      <div className="bg-white mt-8 p-6 rounded-xl shadow">

        <h2 className="text-2xl font-bold mb-4">
          Team Members
        </h2>

        <TeamForm
          memberForm={memberForm}
          handleMemberChange={handleMemberChange}
          handleMemberSubmit={handleMemberSubmit}
        />

        <TeamTable members={members} />

      </div>

    </div>
  );
};

export default Dashboard;