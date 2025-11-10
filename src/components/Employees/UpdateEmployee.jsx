import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getEmployees, updateEmployee } from "../../api/Api";

const UpdateEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    salary: "",
    departmentId: "",
  });

  // Fetch employee by ID
  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await getEmployees(); // Or make a getById API
        const emp = res.data.find((e) => e.id === parseInt(id));
        if (emp) setEmployee(emp);
      } catch (error) {
        console.error("Error fetching employee:", error);
      }
    };
    fetchEmployee();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee({ ...employee, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateEmployee(id, employee);
      alert("✅ Employee updated successfully!");
      navigate("/employees");
    } catch (error) {
      console.error("Error updating employee:", error);
      alert("❌ Failed to update employee");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Update Employee
        </h1>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <label className="font-medium text-gray-700" htmlFor="name">
            Name
          </label>
          <input
            type="text"
            name="name"
            value={employee.name}
            onChange={handleChange}
            className="border-2 border-gray-300 p-3 rounded-lg focus:outline-none focus:border-blue-500 transition"
            required
          />

          <label className="font-medium text-gray-700" htmlFor="email">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={employee.email}
            onChange={handleChange}
            className="border-2 border-gray-300 p-3 rounded-lg focus:outline-none focus:border-blue-500 transition"
            required
          />

          <label className="font-medium text-gray-700" htmlFor="salary">
            Salary
          </label>
          <input
            type="number"
            name="salary"
            value={employee.salary}
            onChange={handleChange}
            className="border-2 border-gray-300 p-3 rounded-lg focus:outline-none focus:border-blue-500 transition"
            required
          />

          <label className="font-medium text-gray-700" htmlFor="departmentId">
            Department ID
          </label>
          <input
            type="number"
            name="departmentId"
            value={employee.departmentId}
            onChange={handleChange}
            className="border-2 border-gray-300 p-3 rounded-lg focus:outline-none focus:border-blue-500 transition"
            required
          />

          <button
            type="submit"
            className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Update Employee
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateEmployee;
