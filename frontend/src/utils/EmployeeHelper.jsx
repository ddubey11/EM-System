
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import DataTable, { Alignment } from 'react-data-table-component';
import React from 'react';

// ✅ Exported columns separately

export const columns = (navigate, handleEdit, handleSalary, handleLeave) => [
  {
    name: "S No",
    selector: (row) => row.sno,
    sortable: true,
    width: "120px",
  },
  {
    name: "Name",
    selector: (row) => row.name,
    sortable: true,
    width: "120px",
  },
  {
    name: "Image",
    width: "130px",
    
        cell: (row) => {
      const imagePath = row.profileImage
        ? `http://localhost:5000/uploads/${row.profileImage}`
        
        : null;
          
      return (
        <div className="flex justify-center items-center w-full h-full">
          <img
            src={imagePath || "/default-avatar.png"}
            alt="profile"
            className="rounded-full w-10 h-10 object-cover sm:w-12 sm:h-12 md:w-14 md:h-14"
            onError={(e) => {
              if (!e.target.src.includes("default-avatar.png")) {
                e.target.src = "/default-avatar.png";
              }
            }}
          />
        </div>
      );
    },
  },
  {
    name: "Department",
    selector: (row) => row.dept_name,
    sortable: true,
    width: "120px",
  },
  {
    name: "DOB",
    selector: (row) =>
      row.dob ? new Date(row.dob).toLocaleDateString("en-IN") : "N/A",
    sortable: true,
    width: "135px",
  },
  
{
  name: "Action",
  cell: (row) => (
    <div className="flex flex-wrap gap-2 justify-center w-full">
      <button
        className="bg-teal-600 hover:bg-teal-800 text-white px-2 py-1 rounded text-sm"
        onClick={() => navigate(`/admin-dashboard/employees/${row._id}`)}
      >
        View
      </button>
      <button
        className="bg-blue-600 hover:bg-blue-800 text-white px-2 py-1 rounded text-sm"
        onClick={() => navigate(`/admin-dashboard/employees/edit/${row._id}`)}
      >
        Edit
      </button>
      <button
        className="bg-yellow-600 hover:bg-yellow-800 text-white px-2 py-1 rounded text-sm"
        onClick={() => handleSalary(row)}
      >
        Salary
      </button>
      <button
        className="bg-red-500 hover:bg-red-700 text-white px-2 py-1 rounded text-sm"
        onClick={() => handleLeave(row)}
      >
        Leave
      </button>
    </div>
  ),
  // Instead, use customStyles to center the cell
  style: {
    justifyContent: 'center',
    display: 'flex',
  },
}

];

// ✅ EmployeeTable component

export const EmployeeTable = ({ data }) => {
  const navigate = useNavigate();

  const handleEdit = (row) => {
    console.log("Edit clicked for:", row);
  };

  const handleSalary = (row) => {
    console.log("Salary clicked for:", row);
  };

  const handleLeave = (row) => {
    console.log("Leave clicked for:", row);
  };

  return <DataTable columns={columns(navigate, handleEdit, handleSalary, handleLeave)} data={data} />;
};

// ✅ fetchDepartments function
export const fetchDepartments = async () => {
  const token = localStorage.getItem('token');

  if (!token) {
    return [];
  }

  try {
    const response = await axios.get('http://localhost:5000/api/department', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (
      response.data &&
      response.data.success &&
      Array.isArray(response.data.departments)
    ) {
      return response.data.departments;
    } else {
      return [];
    }

  } catch (error) {
    if (error.response) {
      const { data } = error.response;
      if (data && data.error) {
        alert(`Error: ${data.error}`);
      }
    } else {
      
      alert("Network error or server is unreachable.");
    }

    return [];
  }
};

// ✅ EmployeeButtons component
export const EmployeeButtons = ({ id, onDepartmentDelete }) => {
  const navigate = useNavigate();

  return (
    <div className="flex space-x-3">
      <button
        className="px-4 py-1 bg-teal-600 rounded-lg hover:bg-teal-700 text-white"
        onClick={() => navigate(`/admin-dashboard/department/${id}`)}
      >
        View
      </button>
      <button className="px-4 py-1 bg-blue-600 rounded-lg hover:bg-blue-700 text-white">
        Edit
      </button>
      <button className="px-4 py-1 bg-yellow-600 rounded-lg hover:bg-yellow-700 text-white">
        Salary
      </button>
      <button className="px-4 py-1 bg-red-600 rounded-lg hover:bg-red-700 text-white">
        Leave
      </button>
    </div>
  );
 
};
