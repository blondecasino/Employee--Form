import React, { useState, useEffect } from 'react';
import EmployeeWeb from './components/EmployeeWeb';
import EmployeeList from './components/EmployeeList';

function App() {
  // ✅ Load from localStorage immediately
  const [employees, setEmployees] = useState(() => {
    const savedData = localStorage.getItem('employees');
    return savedData ? JSON.parse(savedData) : [];
  });

  // ✅ Save to localStorage whenever employees change
  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees));
  }, [employees]);

  // ✅ Add employee
  const addEmployee = (employee) => {
    setEmployees([...employees, employee]);
  };

  // ✅ Delete employee
  const deleteEmployee = (index) => {
    const updatedEmployees = employees.filter((_, i) => i !== index);
    setEmployees(updatedEmployees);
  };

  return (
    <div className="app-container">
      <EmployeeWeb addEmployee={addEmployee} />

      <EmployeeList
        employees={employees}
        deleteEmployee={deleteEmployee}
      />
    </div>
  );
}

export default App;