import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Patiants() {

  const [search, setSearch] = useState('')
  const [patients, setPatients] = useState([])

 


  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/PatientGet/?q=${search}`)
      .then(res => setPatients(res.data))
      .catch(err => console.error(err))
  }, [search])




  const length = patients.length

  const navigate = useNavigate();

  const navigateto = (Go, id) => {
    if (Go === 'register') {
      navigate('addpatient');
    }
    if (Go === 'prescription') {
      navigate(`Prescription/${id}`);
    }
  };



  return (


    <div>
      <div className="patient-navbar">
        <div className="navbar-left">
          Patient List
        </div>

        <div className="navbar-center">
          <input
            type="text"
            className="search-bar"
            placeholder="Search patients..."
            name="search_patient"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="navbar-right">
          <button
            className="register-btn"
            onClick={() => navigateto('register')}
          >
            Register New Patient
          </button>
        </div>
      </div>

      <div className="center" >
        <div className="patient-total">Total Patients: {length}</div>

        <div className="patient-datas">
          <div className="table-headers">
            <div className="col-no">No.</div>
            <div className="col-name">Name</div>
            <div className="col-age">Age</div>
            <div className="col-phone">Phone</div>
            <div className="col-address">Address</div>
            <div className="col-action">Action</div>
          </div>

          {patients.map((x, i) => (
            <div className="patient-row" key={x.id}>
              <div className="col-no" data-label="No.">{i + 1}</div>
              <div className="col-name" data-label="Name">{x.name}</div>
              <div className="col-age" data-label="Age">{x.age}</div>
              <div className="col-phone" data-label="Phone">{x.phone}</div>
              <div className="col-address" data-label="Address">{x.address}</div>

              <div className="col-action">
                <button
                  className="add-prescription-btn"
                  onClick={() => navigateto("prescription", x.id)}
                >
                  Add Prescription
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>


  );
}

export default Patiants;

