import React from 'react'
import EmployeeList from '../EmployeeList'

const Employee = () => {
  return (
    <div>
        <div className="employee-id">
            <div>
                <h1>{Employee.name}</h1>
                <p>{Employee.email}</p>
                <span>{Employee.salary}</span>
            </div>
        </div>
    </div>
  )
}

export default Employee