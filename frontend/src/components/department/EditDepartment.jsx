import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const EditDepartment = () => {
    const {id} = useParams()
    const [department, setDepartment] = useState([])
    const [depLoading, setDepLoading] = useState(false)
    const navigate = useNavigate()

  useEffect(() => {
    const fetchDepartments = async () => {
      setDepLoading(true);
      try {
        const response = await axios.get(
            `http://localhost:5000/api/department/${id}`, 
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                }
            });

        if (response.data.success) {
            setDepartment(response.data.department)
        }
      } catch (error) {
        if (error.response && !error.response.data.success) {
          alert(error.response.data.error);
        }
      } finally {
        setDepLoading(false);
      }
    };

    fetchDepartments();
    }, []);

    const handleChange = (e) => {
    const { name, value } = e.target;
    setDepartment({ ...department, [name]: value });
    };
    const handleSubmit = async(e) => {
        e.preventDefault();
  try {
    const response = await axios.put(`http://localhost:5000/api/department/${id}`, 
    department, 
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    }
    );
    if(response.data.success){
     navigate('/admin-dashboard/departments');
    }
    } catch (error) {
    console.error("API Error:", error);
    if (error.response && error.response.data && error.response.data.error) {
      alert(error.response.data.error);
    } else {
      alert("Something went wrong while adding department.");
    }
  }
};
  return (
    <>{depLoading ? <div>Loading...</div> :
    <div className='max-w-3xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md w-96'>
      <h3>Edit Department</h3>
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
            onChange={handleChange}
            value={department.dept_name}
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
            placeholder='Description'
            onChange={handleChange}
            value={department.description}
            className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
            rows="4"
          />
        </div>
        <button
          type='submit'
          className='w-full mt-6 bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded'
        >
          Submit Edit
        </button>
      </form>
    </div>
    }</>
  )
}

export default EditDepartment;