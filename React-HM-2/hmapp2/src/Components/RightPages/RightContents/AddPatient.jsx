
import axios from 'axios'
import React, { useState } from 'react'


function AddPatient() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    phone: "",
    address: "",
  })
  const [error, setError] = useState('')
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!/^\d{10}$/.test(formData.phone)) {
      setError("Phone number must contain exactly 10 digits");
      return;
    }

    setError("");

    axios.post("http://127.0.0.1:8000/PatientPost/", formData)
      .then(res => {
        setFormData({
          name: "",
          age: "",
          phone: "",
          address: "",
        });
        console.log(res.data);
      })
      .catch(err => console.log(err.response.data));

  }

  return (
    <div className='center'>
      <div className="form-container">
        <h2 className="form-title">Register New Patient</h2>

        <form onSubmit={handleSubmit} className="patient-form">
          <input
            className="form-input"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            className="form-input"
            name="age"
            type="number"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            required
          />
           {error && <div style={{color:'red'}}>{error}</div>}
          <input
            className="form-input"
            name="phone"
            type="number"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          
          <textarea
            className="form-textarea"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            required
          />


          <button type="submit" className="form-button">Submit</button>
        </form>
      </div>
    </div>
  )
}

export default AddPatient