import React, { useState, useEffect } from "react";
import { getEmployees, getDepartment, getEmployeeById } from "./api/Api";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [employee, setEmployee] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [empId, setEmpId] = useState("");
  const [singleEmp, setSingleEmp] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const empRes = await getEmployees();
      const deptRes = await getDepartment();
      setEmployee(empRes.data);
      setDepartments(deptRes.data);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };

  const handleSearch = async () => {
    if (!empId) {
      setError("Please enter an Employee ID");
      setSingleEmp(null);
      return;
    }
    try {
      const res = await getEmployeeById(empId);
      setSingleEmp(res.data);
      setError("");
    } catch {
      setSingleEmp(null);
      setError("Employee not found!");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <div className="flex-1 flex flex-col">
        <div className="p-8">
          <h1 className="text-4xl font-bold mb-8 text-gray-800">Dashboard</h1>

          {/* ✅ Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-10">
            <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center justify-center hover:shadow-xl transition">
              <h2 className="text-lg font-medium text-gray-600 mb-2">
                Total Employees
              </h2>
              <p className="text-3xl font-bold text-blue-600">
                {employee.length}
              </p>
            </div>

            <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center justify-center hover:shadow-xl transition">
              <h2 className="text-lg font-medium text-gray-600 mb-2">
                Total Departments
              </h2>
              <p className="text-3xl font-bold text-green-600">
                {departments.length}
              </p>
            </div>

            <div
              onClick={() => navigate("/employees")}
              className="bg-blue-600 shadow-lg rounded-lg p-6 flex flex-col items-center justify-center text-white cursor-pointer hover:bg-blue-700 transition"
            >
              <h2 className="text-lg font-medium mb-2">View Employees</h2>
              <p className="font-semibold">Click to see list</p>
            </div>

            <div
              onClick={() => navigate("/departments")}
              className="bg-green-600 shadow-lg rounded-lg p-6 flex flex-col items-center justify-center text-white cursor-pointer hover:bg-green-700 transition"
            >
              <h2 className="text-lg font-medium mb-2">View Departments</h2>
              <p className="font-semibold">Click to see list</p>
            </div>
          </div>

          {/* ✅ Search Employee by ID */}
          <div className="bg-white shadow-lg rounded-lg p-6 mb-10">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Search Employee by ID
            </h2>
            <div className="flex gap-3 mb-4">
              <input
                type="number"
                placeholder="Enter Employee ID"
                value={empId}
                onChange={(e) => setEmpId(e.target.value)}
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button
                onClick={handleSearch}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Search
              </button>
            </div>
            {error && (
              <p className="text-red-500 font-medium text-center">{error}</p>
            )}
            {singleEmp && (
              <div className="border-t border-gray-200 pt-4 mt-4">
                <h3 className="text-lg font-semibold text-gray-700 mb-2">
                  Employee Details
                </h3>
                <p>
                  <span className="font-medium">ID:</span> {singleEmp.id}
                </p>
                <p>
                  <span className="font-medium">Name:</span> {singleEmp.name}
                </p>
                <p>
                  <span className="font-medium">Email:</span> {singleEmp.email}
                </p>
                <p>
                  <span className="font-medium">Department:</span>{" "}
                  {singleEmp.departmentName}
                </p>
                <p>
                  <span className="font-medium">Salary:</span> ₹
                  {singleEmp.salary}
                </p>
                <button
                  onClick={() => window.print()}
                  className="mt-4 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
                >
                  Print Employee Details
                </button>
              </div>
            )}
          </div>

          {/* ✅ Recent Employees */}
          <div className="bg-white shadow-lg rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4">Recent Employees</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
                      Salary
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
                      Department
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {employee.slice(0, 5).map((emp) => (
                    <tr
                      key={emp.id}
                      className="hover:bg-gray-50 transition cursor-pointer"
                      onClick={() => setEmpId(emp.id)}
                    >
                      <td className="px-6 py-4 text-gray-800">{emp.name}</td>
                      <td className="px-6 py-4 text-gray-800">{emp.email}</td>
                      <td className="px-6 py-4 text-gray-800">{emp.salary}</td>
                      <td className="px-6 py-4 text-gray-800">
                        {emp.departmentName || "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button
              onClick={() => navigate("/employees")}
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              View All Employees
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
