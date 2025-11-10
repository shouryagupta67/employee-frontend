import axios from "axios";

const API_Base_URL = "http://localhost:8080/api/employees";
const BASE_URL ="http://localhost:8080"
const API_Base_URL2 ="http://localhost:8080/api/departments";

export const getEmployees = async () => {
    return await axios.get(API_Base_URL);

};



export const addEmployee = async (employee) =>{
      return await axios.post(API_Base_URL, employee);
}

export const getEmployeeById = async (employeeId) =>{
    return await axios.get(`${API_Base_URL}/${employeeId}`);
}

export const updateEmployee = async (employeeId, employee)=>{
    return axios.put(`${API_Base_URL}/${employeeId}`, employee);
}

export const deleteEmployee = async(employeeId) =>{
    return await axios.delete(`${API_Base_URL}/${employeeId}`);
}



export const getDepartment = async () => {
    return await axios.get(API_Base_URL2);

};

export const addDepartment = async (department) =>{
      return await axios.post(API_Base_URL2, department);
}

export const getDepartmentById = async (departmentId) =>{
    return await axios.get(`${API_Base_URL2}/${departmentId}`);
}

export const updateDepartment = async (departmentId, department)=>{
    return axios.put(`${API_Base_URL2}/${departmentId}`, department);
}

export const deleteDepartment = async(departmentId) =>{
    return await axios.delete(`${API_Base_URL2}/${departmentId}`);
}

export const registerUser = async (userData) => {
  try {
    const response = await axios.post(`${BASE_URL}/auth/register`, userData);
    return response.data;
  } catch (error) {
    console.error("Error registering user:", error);
    throw error;
  }

}

export const loginUser = async (credentials) => {
  const response = await axios.post(`${BASE_URL}/auth/login`, credentials);
  return response.data;
};

