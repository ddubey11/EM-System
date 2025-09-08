import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import DataTable from 'react-data-table-component';
import { columns, DepartmentButtons } from '../../utils/DepartmentHelper';

const DepartmentList = () => {
  const [departments, setDepartments] = useState([]);
  const [depLoading, setDepLoading] = useState(false);
  const [filteredDepartments, setFilterdDepartments] = useState([])

  const onDepartmentDelete = async (id) => {
  const data = departments.filter(dep => dep._id !== id);
  setDepartments(data);
  }
  useEffect(() => {
    const fetchDepartments = async () => {
      setDepLoading(true);
      try {
        const response = await axios.get('http://localhost:5000/api/department', {
          headers: {
            "Authorization": `Bearer ${localStorage.getItem('token')}`
          }
        });

        if (response.data.success) {
          let sno = 1;
          const data = response.data.departments.map(dep => ({
            _id: dep._id,
            sno: sno++,
            dept_name: dep.dept_name,
            action: (<DepartmentButtons id={dep._id} onDepartmentDelete= {onDepartmentDelete}/>),
          }));
          setDepartments(data);
          setFilterdDepartments(data);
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

  const filterDepartments = (e) =>{
    const records = departments.filter((dep) =>
    dep.dept_name.toLowerCase().includes(e.target.value.toLowerCase()))
    setFilterdDepartments(records)
  }
  return (
    <>
      {depLoading ? (
        <div>Loading...</div>
      ) : (
        <div className='p-5'>
          <div className='text-center'>
            <h3 className='text-2xl font-bold'>Manage Departments</h3>
          </div>
          <div className='flex justify-between items-center'>
            <input
              type="text"
              placeholder='Search by Dept Name'
              className='rounded-lg px-4 py-0.5 border'
              onChange={filterDepartments}
            />
            <Link
              to="/admin-dashboard/add-department"
              className='px-4 py-1 bg-teal-600 rounded-lg text-white'
            >
              Add New Department
            </Link>
          </div>
          <div className='mt-5 p-4 rounded-lg shadow-md bg-teal-200'>
            
            <DataTable 
            columns={columns} 
            data={filteredDepartments} 
            pagination
            highlightOnHover
            striped
            className='bg-white rounded-md'/>
          </div>
        </div>
      )}
    </>
  );
};

export default DepartmentList;