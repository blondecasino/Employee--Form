import React from 'react';

function EmployeeList(props) {
  return (
    <div className="employee-list">
      <h2>Employee List</h2>

      {props.employees.length === 0 && (
        <p>No employees added yet.</p>
      )}

      <ul>
        {props.employees.map((employee, index) => (
          <li key={index}>
            <strong>{employee.name}</strong><br />
            {employee.email}<br />
            {employee.title} — {employee.department}
            
            <br />

            <button onClick={() => props.deleteEmployee(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default EmployeeList;
