
import EmployeeList from './components/Employees/EmployeeList'
import Navbar from './components/Navbar'
import { Routes } from 'react-router-dom'
import UpdateEmployee from './components/Employees/UpdateEmployee'
import NotFound from './pages/NotFound'
import Home from './Home'
import AddEmployee from './components/Employees/AddEmployee'
import { Route } from 'react-router-dom'
import DepartmentList from './components/Departments/DepartmentList'
import Login from './Authentication/Login'
import AddDepartment from './components/Departments/AddDepartment'
import Register from './Authentication/Register'
import { Navigate } from 'react-router-dom'

function App() {


  function PrivateRoute({ children }) {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  return isLoggedIn ? children : <Navigate to="/login" />;
}

  return (
    <>
      <Navbar/>
      <div className=''>
        <Routes>
          
          
        <Route path="/" element={
          <PrivateRoute>
            <Home/>
          </PrivateRoute>
        
          }/>
        <Route path="/addEmployee" element={<AddEmployee/>}/>
        <Route path="/employees" element={
            <PrivateRoute>
            <EmployeeList/>
            </PrivateRoute>
          
         
         
          }/>
        <Route path="/departments" element={<DepartmentList/>}/>
        <Route path="*" element={<NotFound/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path="/addDepartment" element={<AddDepartment/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/login' element={<Register/>}/>
       <Route path="/editEmployee/:id" element={<UpdateEmployee />} />
      </Routes>
      </div>
      
    </>
  )
}

export default App
