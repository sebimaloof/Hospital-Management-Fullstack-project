import { React, useState } from 'react'
import axios from "axios"



function Departmentform() {
    const [department, setDepartment] = useState({
        dep_name: '',
        dep_description: ''
    });


    const handleChange = (e) => {
        const { name, value } = e.target;
        setDepartment({ ...department, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        axios.post('http://127.0.0.1:8000/DepartmentPost/', department)
            .then(res => {

                setDepartment({ department: "", description: "" });
            })
            .catch(err => console.error(err));

        setDepartment({
            dep_name: '',
            dep_description: ''

        })



    };
    return (
        <div className='center'>
            <div style={{width:'300px',margin:'auto'}}>
                <h1>department Form</h1>
            </div>
            <div className="departmentForm">
                <form onSubmit={handleSubmit}>
                    <label >Department Name</label>
                    <input type="text" name="dep_name" value={department.dep_name} placeholder="Department Name" onChange={handleChange} required />
                    <label >Department Description</label>
                    <textarea name="dep_description" value={department.dep_description} placeholder="Department Description" onChange={handleChange} required />

                    <button type="submit">Add Department</button>
                </form>

            </div>



        </div>
    )
}

export default Departmentform
