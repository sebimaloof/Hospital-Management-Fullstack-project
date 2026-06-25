import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { MdDelete } from "react-icons/md";


function Doctors() {

  const [filter, setFilter] = useState('')

  const [getDoc, setGetDOc] = useState([])

  const deleteDoctor = (id, fname, lname) => {
    const DoctorDelete = window.confirm(`Are you sure you want to delete Dr.${fname + lname} ?`);
    if (!DoctorDelete) return;
    
    axios.delete(`http://127.0.0.1:8000/Deletedoctor/${id}`)
      .then(response => {
        setGetDOc(prev => prev.filter(doc => doc.id !== id));
      })
      .catch(err => {
        console.error(err);
      });
  }

  useEffect(() => {

    axios.get(`http://127.0.0.1:8000/DoctorsGet/?q=${filter}`)
      .then(res => setGetDOc(res.data))
      .catch(err => console.error(err))

  }, [filter])


  return (
    <div className='doctors-main'>
      <div className="doctors-header">
        <div className="doctors-header-inner">
          <div className="doctors-header-title">
            Doctor's List
          </div>
          <div className="navbar-center">
            <input
              type="text"
              className="search-bar"
              placeholder="Search Doctors..."
              name="search_medicine"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="doc_data">
        {getDoc.map((x, index) => (
          <div className='doctors-page' key={index} style={{ position: 'relative' }}>

            <div className='doctors-center'>

              <div className='doctors-top'>

                <div className='doc-image'>
                  <img
                    src={`http://127.0.0.1:8000${x.image}`}
                    alt={x.firstname}
                    width="150"
                  />
                </div>
                <div className='doc-name'>{x.firstname} {x.lastname}</div>
                <div className='doc-role'>{x.department}</div>
                <div className='doc-qualification'>{x.qualification}</div>
              </div>

              <div className='doctors-details'>
                <div><strong>Specialize:</strong> {x.specialize}</div>
                <div><strong>Contact:</strong>{x.phone}</div>
                <div><strong>Email:</strong> {x.email}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                
                <div className='Doc-Delete' style={{ position: 'absolute', top: '5px', right: '5px' }} onClick={() => deleteDoctor(x.id, x.firstname, x.lastname)} >
                  <MdDelete />
                
                </div>
              </div>

            </div>

          </div>
        ))}
      </div>
    </div>
  )
}

export default Doctors
