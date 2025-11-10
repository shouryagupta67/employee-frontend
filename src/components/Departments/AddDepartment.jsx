import React, { useState } from "react";
import { addDepartment } from "../../api/Api";
import { useNavigate } from "react-router-dom";

const AddDepartment = () => {
  const navigate = useNavigate();

  const [department, setDepartment] = useState({
    name: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDepartment({ ...department, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDepartment(department);
      alert("✅ Department added successfully!");
      setDepartment({ name: "", description: "" });
      navigate("/departments");
    } catch (error) {
      console.error("Error adding department:", error);
      alert("❌ Failed to add department");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Add Department
        </h1>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <label className="font-medium text-gray-700" htmlFor="name">
            Department Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            value={department.name}
            onChange={handleChange}
            placeholder="Enter department name"
            required
            className="border-2 border-gray-300 p-3 rounded-lg focus:outline-none focus:border-blue-500 transition"
          />

          <label className="font-medium text-gray-700" htmlFor="description">
            Description
          </label>
          <input
            type="text"
            name="description"
            id="description"
            value={department.description}
            onChange={handleChange}
            placeholder="Enter department description"
            required
            className="border-2 border-gray-300 p-3 rounded-lg focus:outline-none focus:border-blue-500 transition"
          />

          <button
            type="submit"
            className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Add Department
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddDepartment;
