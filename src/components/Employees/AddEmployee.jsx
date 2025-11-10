import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addEmployee } from "../../api/Api";

const AddEmployee = ({ onEmployeeAdded }) => {
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    salary: "",
    departmentId: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee({ ...employee, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addEmployee(employee);
      alert("✅ Employee added successfully!");
      setEmployee({ name: "", email: "", salary: "", departmentId: "" });
      if (onEmployeeAdded) onEmployeeAdded();
      navigate("/");
    } catch (error) {
      console.error("Error adding employee:", error);
      alert("❌ Failed to add employee");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Add Employee
        </h1>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <label className="font-medium text-gray-700" htmlFor="name">
            Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            value={employee.name}
            onChange={handleChange}
            placeholder="Enter employee name"
            required
            className="border-2 border-gray-300 p-3 rounded-lg focus:outline-none focus:border-blue-500 transition"
          />

          <label className="font-medium text-gray-700" htmlFor="email">
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            value={employee.email}
            onChange={handleChange}
            placeholder="Enter employee email"
            required
            className="border-2 border-gray-300 p-3 rounded-lg focus:outline-none focus:border-blue-500 transition"
          />

          <label className="font-medium text-gray-700" htmlFor="salary">
            Salary
          </label>
          <input
            type="number"
            name="salary"
            id="salary"
            value={employee.salary}
            onChange={handleChange}
            placeholder="Enter employee salary"
            required
            className="border-2 border-gray-300 p-3 rounded-lg focus:outline-none focus:border-blue-500 transition"
          />

          <label className="font-medium text-gray-700" htmlFor="departmentId">
            Department ID
          </label>
          <input
            type="number"
            name="departmentId"
            id="departmentId"
            value={employee.departmentId}
            onChange={handleChange}
            placeholder="Enter department ID"
            required
            className="border-2 border-gray-300 p-3 rounded-lg focus:outline-none focus:border-blue-500 transition"
          />

          <button
            type="submit"
            className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Add Employee
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddEmployee;
