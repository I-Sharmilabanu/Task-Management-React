import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Home({ tasks, setTasks }) {
  const navigate = useNavigate();

  const [statusFilter, setStatusFilter] = useState("");

  const handleDelete = (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
  };

  const handleEdit = (task, index) => {
    navigate("/create", { state: { task, index } });
  };

  
  const displayedTasks =
    statusFilter === ""
      ? tasks
      : tasks.filter((t) => t.status === statusFilter);

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-4 text-center">🗒️Task Management</h1>

      
      <div className="mb-4">
        <label className="mr-2 font-semibold">Filter:</label>
        <select
          className="border p-2 rounded"
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
          <option value="In Progress">In Progress</option>
        </select>
      </div>

      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Name</th>
            <th className="border p-2">Title</th>
            <th className="border p-2">Message</th>
            <th className="border p-2">Date</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {displayedTasks.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center p-10 text-gray-500">
                No tasks found
              </td>
            </tr>
          ) : (
            displayedTasks.map((task, index) => (
              <tr key={index}>
                <td className="border p-2">{task.name}</td>
                <td className="border p-2">{task.title}</td>
                <td className="border p-2">{task.message}</td>
                <td className="border p-2">{task.date}</td>
                <td className="border p-2">{task.status}</td>
                <td className="border p-2 space-x-2">
                  <button
                    onClick={() => handleEdit(task, index)}
                    className="bg-blue-600 px-2 py-1 text-white rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(index)}
                    className="bg-red-600 px-2 py-1 text-white rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <button
        onClick={() => navigate("/create")}
        className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
      >
        + Create Task
      </button>
    </div>
  );
}