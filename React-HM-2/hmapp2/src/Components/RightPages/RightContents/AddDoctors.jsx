import axios from 'axios';
import React, { useState } from 'react';

const initialDocState = {
    firstname: '',
    lastname: '',
    gender: '',
    phone: '',
    email: '',
    dob: '',
    adress: '',
    department: 'General Medicine',
    specialize: '',
    qualification: '',
    image: null
};


function AddDoctors() {
    const [Doc, setDoc] = useState(initialDocState);
    const [error, setError] = useState({})

    const validate = () => {
        const newError = {}

        if (!/^\d{10}$/.test(Doc.phone)) {
            newError.phone = "Phone number must contain exactly 10 digits"
        }
        if (Doc.email && !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(Doc.email)) {
            newError.email = 'invalid email address'
        }
        setError(newError)

        return Object.keys(newError).length === 0;

    }

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === 'image') {
            setDoc({ ...Doc, image: files[0] });
        } else {
            setDoc({ ...Doc, [name]: value });
        }
    };


    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validate() ){
            return ; 
        }

        const formData = new FormData();
        Object.keys(Doc).forEach((key) => {
            formData.append(key, Doc[key]);
        });


        axios.post('http://127.0.0.1:8000/DoctorsPost/', formData)
            .then((res) => {
                setDoc(initialDocState);
            })
            .catch((err) => console.error(err));



    };

    return (
        <div className='center'>
            <div className='adddoc_top'>
                <h1 className="title">Add Doctor's</h1>
                <div className='Add_doctors'>
                    <form onSubmit={handleSubmit}>
                        <div className="doctor-form">

                            <div className='Add_doc-div'>
                                <label>First Name</label>
                                <input
                                    type="text"
                                    name='firstname'
                                    value={Doc.firstname}
                                    placeholder='First Name'
                                    onChange={handleChange} required
                                />
                            </div>

                            <div className='Add_doc-div'>
                                <label>Last Name</label>
                                <input
                                    type="text"
                                    name='lastname'
                                    value={Doc.lastname}
                                    placeholder='Last Name'
                                    onChange={handleChange}
                                />
                            </div>

                            <div className='Add_doc-div'>
                                <label >Gender</label>
                                <select name="gender" value={Doc.gender} onChange={handleChange} required >
                                    <option value="" disabled>
                                        Select gender
                                    </option>
                                    <option value="male">male</option>
                                    <option value="female">female</option>
                                </select >
                            </div>

                            <div className='Add_doc-div'>
                                <label style={{color: error.phone? 'red' : ''}}>{error.phone ? error.phone:'Phone Number'}</label>
                                <input
                                    type="number"
                                    name="phone"
                                    value={Doc.phone}
                                    placeholder='Phone Number'
                                    onChange={handleChange} required
                                />
                            </div>

                            <div className='Add_doc-div'>
                                <label style={{color: error.email? 'red' : ''}}>{error.email ? error.email:'Email'}</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={Doc.email}
                                    placeholder='Email Address'
                                    onChange={handleChange}
                                />
                            </div>

                            <div className='Add_doc-div'>
                                <label>Date of Birth</label>
                                <input
                                    type="date"
                                    name="dob"
                                    value={Doc.dob}
                                    onChange={handleChange} required
                                />
                            </div>

                            <div className='Add_doc-div'>
                                <label>Address</label>
                                <input
                                    type="text"
                                    name="adress"
                                    value={Doc.adress}
                                    placeholder='Address'
                                    onChange={handleChange} required
                                />
                            </div>

                            <div className='Add_doc-div'>
                                <label>Department</label>
                                <select name="department" value={Doc.department} onChange={handleChange} required>
                                    <option value="Cardiology">Cardiology</option>
                                    <option value="Neurology">Neurology</option>
                                    <option value="Orthopedics">Orthopedics</option>
                                    <option value="Pediatrics">Pediatrics</option>
                                    <option value="Gynecology & Obstetrics">Gynecology & Obstetrics</option>
                                    <option value="General Medicine">General Medicine</option>
                                    <option value="Surgery">Surgery</option>
                                    <option value="Dermatology">Dermatology</option>
                                    <option value="ENT">ENT</option>
                                    <option value="Radiology">Radiology</option>
                                </select>
                            </div>

                            <div className='Add_doc-div'>
                                <label>Specialization</label>
                                <input
                                    type="text"
                                    name="specialize"
                                    value={Doc.specialize}
                                    placeholder='Specialization'
                                    onChange={handleChange} required
                                />
                            </div>

                            <div className='Add_doc-div'>
                                <label>Qualification</label>
                                <input
                                    type="text"
                                    name="qualification"
                                    value={Doc.qualification}
                                    placeholder='Qualification'
                                    onChange={handleChange} required
                                />
                            </div>

                            <div className='Add_doc-div'>
                                <label>Image</label>
                                <input type="file" name="image" onChange={handleChange} />
                            </div>

                        </div>

                        <button type='submit'>Add Doctor</button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default AddDoctors;
