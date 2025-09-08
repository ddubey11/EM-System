import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddDepartment = () => {
  const [department, setDepartment] = useState({
    dept_name: '',
    description: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDepartment({ ...department, [name]: value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await axios.post('http://localhost:5000/api/department/add', department, {
      headers: {
        "Authorization": `Bearer ${localStorage.getItem('token')}`
      }
    });
        navigate('/admin-dashboard/departments');
    }
     catch (error) {
    console.error("API Error:", error);
    if (error.response && error.response.data && error.response.data.error) {
      alert(error.response.data.error);
    } else {
      alert("Something went wrong while adding department.");
    }
  }
};

  return (
    <div className='max-w-3xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md w-96'>
      <h3>Add New Department</h3>
      <form onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="dept_name"
            className='text-sm font-medium text-gray-700'
          >
            Department Name
          </label>
          <input
            type="text"
            name="dept_name"
            value={department.dept_name}
            onChange={handleChange}
            placeholder='Department Name'
            className='mt-1 w-full p-2 border border-gray-300 rounded-md'
          />
        </div>
        <div className='mt-3'>
          <label
            htmlFor="description"
            className='block text-sm font-medium text-gray-700'
          >
            Description
          </label>
          <textarea
            name="description"
            value={department.description}
            placeholder='Description'
            onChange={handleChange}
            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
            rows="4"
          />
        </div>
        <button
          type='submit'
          className='w-full mt-6 bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded'
        >
          Add Department
        </button>
      </form>
    </div>
  );
};

export default AddDepartment;