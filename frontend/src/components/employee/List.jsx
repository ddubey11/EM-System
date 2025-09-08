import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { columns } from '../../utils/EmployeeHelper';
import DataTable from 'react-data-table-component';

const List = () => {
  const [employees, setEmployees] = useState([]);
  const [empLoading, setEmpLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEmployees = async () => {
      setEmpLoading(true);
      try {
        const response = await axios.get('http://localhost:5000/api/employee', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });

        if (response.data.success && Array.isArray(response.data.employees)) {
          let sno = 1;
          const data = response.data.employees.map((emp) => ({
            _id: emp._id,
            sno: sno++,
            dept_name: emp.department?.dept_name || 'N/A',
            name: emp.userId?.name || 'N/A',
            dob: emp.dob ? new Date(emp.dob).toLocaleDateString("en-IN") : 'N/A',
            profileImage: 
                emp.userId?.profileImage && emp.userId.profileImage !== 'undefined'
                ? emp.userId.profileImage
                : null,   

          }));
          setEmployees(data);
        } else {
          setEmployees([]);
        }
      } catch (error) {
        console.error("Error fetching employees:", error);
        alert("Failed to load employees.");
        setEmployees([]);
      } finally {
        setEmpLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  // Handlers for action buttons
  const handleEdit = (row) => {
    console.log("Edit clicked for:", row);
  };

  const handleSalary = (row) => {
    console.log("Salary clicked for:", row);
  };

  const handleLeave = (row) => {
    console.log("Leave clicked for:", row);
  };

  return (
    <div className="p-5">
      <div className="text-center mb-4">
        <h3 className="text-2xl font-bold">Manage Employee</h3>
      </div>

      <div className="flex justify-between items-center mb-4">
        <input
          type="text"
          placeholder="Search by Employee Name"
          className="rounded-lg px-4 py-0.5 border"
        />
        <Link
          to="/admin-dashboard/add-employee"
          className="px-4 py-1 bg-teal-600 rounded-lg text-white"
        >
          Add Employee
        </Link>
      </div>

      <DataTable
        columns={columns(navigate, handleEdit, handleSalary, handleLeave)}
        data={employees}
        progressPending={empLoading}
        pagination
        highlightOnHover
        className="rounded shadow"
      />
    </div>
  );
};

export default List;
