import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function CreateTask({ tasks, setTasks }) {
  const navigate = useNavigate();
  const location = useLocation();

  const editData = location.state?.task;
  const editIndex = location.state?.index;

  const [form, setForm] = useState({
    name: "",
    title: "",
    message: "",
    date: "",
    status: "Pending",
  });

  useEffect(() => {
    if (editData) {
      setForm(editData);
    }
  }, [editData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editData) {
      const updated = [...tasks];
      updated[editIndex] = form;
      setTasks(updated);
    } else {
      setTasks([...tasks, form]);
    }

    navigate("/");
  };

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-10  p-4 text-center bg-green-500 rounded-lg inline-block ">
        Create Task
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4 mx-auto max-w-3xl border bg-blue-500 p-10 rounded-lg shadow-md">

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className="border p-3 w-full rounded"
          required
        />

        <input
          type="text"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          className="border p-3 w-full rounded"
          required
        />

        <textarea
          name="message"
          placeholder="Message"
          value={form.message}
          onChange={handleChange}
          className="border p-3 w-full rounded"
          required
        ></textarea>

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="border p-3 w-full rounded"
          required
        />

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="border p-3 w-full rounded"
        >
          <option value="">All</option>
          <option>Pending</option>
          <option>Completed</option>
          <option>In Progress</option>
        </select>

        <div className="flex space-x-4">
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded"
          >{editData? "Update":"Submit" }
            
          </button>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="bg-red-600 text-white px-4 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}