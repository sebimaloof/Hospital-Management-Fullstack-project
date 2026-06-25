import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Stock() {

  const medData = {
    medname: '',
    medprice: '',
    medstock: 0,
    medmanufacturer: '',
    medmfd: '',
    medexp: '',
    meddescription: '',
    medbatchnumber: '',
    medimage: null,
  }

  const [medicine, setMedicine] = useState(medData)



  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === 'medimage') {
      setMedicine({ ...medicine, medimage: files[0] });
    } else if (name === 'medprice' || name === 'medstock') {
      setMedicine({ ...medicine, [name]: value === '' ? 0 : Number(value) });
    } else {
      setMedicine({ ...medicine, [name]: value });
    }
  };

  const handlesubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();

    Object.keys(medicine).forEach((key) => {
      let value = medicine[key];

      // Skip null file
      if (key === 'medimage' && value === null) return;

      formData.append(key, value);
    });

    axios.post('http://127.0.0.1:8000/MedicineStockPost', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
      .then((res) => setMedicine(medData))
      .catch((err) => console.error(err.response?.data || err.message));
  };





  const [medlist, setMedlist] = useState([])
  const [selectedMedicine, setSelectedMedicine] = useState(null);

  const medicinedetails = Object.values(
    medlist.reduce((acc, med) => {
      const sorted = med.medname;

      if (!acc[sorted])
        acc[sorted] = {
          medicinename: sorted,
          other: []
        }
      acc[sorted].other.push({
        id: med.id,
        name: med.medname,
        price: med.medprice,
        stock: med.medstock,
        manufa: med.medmanufacturer,
        mfd: med.medmfd,
        exp: med.medexp,
        descrip: med.meddescription,
        batch: med.medbatchnumber
      })


      return acc;

    }, {})
  )
  const [selectedMedicineName, setSelectedMedicineName] = useState("");

  const handleMedicineSelect = (e) => {
    const medName = e.target.value;
    setSelectedMedicineName(medName);

    const selected = medicinedetails.find(
      (m) => m.medicinename === medName
    );

    if (selected) {
      setSelectedMedicine(selected.other[0]);
    } else {
      setSelectedMedicine(null);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setSelectedMedicine((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


  const updatedSubmit = (e) => {
    e.preventDefault()

    axios.put('http://127.0.0.1:8000/MedicineStockPut',
      {
        id: selectedMedicine.id,
        medprice: selectedMedicine.price,
        medstock: selectedMedicine.stock,
        medmanufacturer: selectedMedicine.manufa,
        medmfd: selectedMedicine.mfd,
        medexp: selectedMedicine.exp,
        meddescription: selectedMedicine.descrip,
        medbatchnumber: selectedMedicine.batch,
      }
    )
      .then(res => (
        setSelectedMedicine(null),
        setSelectedMedicineName("")

      ))
      .catch(err => console.error(err))

    console.log(selectedMedicine)
  }





  useEffect(() => {
    axios.get('http://127.0.0.1:8000/MedicineStockGet/')
      .then(res => setMedlist(res.data))
      .catch(err => console.error(err))
  }, [])

  const [update, setUpdate] = useState('Add')

  const pass = (get) => {
    setUpdate(get)
  }



  return (
    
    <div className='sample2'>
      <div className="stock-header">
        <div>{update === 'Add' ? (
          <h4 className="title">Add Stock</h4>
        ) : <h4 className="title">Update Stock</h4>}</div>

        <div className='mobile_res'>
          <button className='stocknav' onClick={() => pass('Add')} >ADD</button>
          <button className='stocknav stocknav-spaced' onClick={() => pass('Edit')} >UPDATE</button>
        </div>

      </div>
      <div className="stock-form-wrap">

        {update === 'Add' ? (
          <div className='adddoc_top'>
            <div className='Add_doctors'>
              <form onSubmit={handlesubmit}>
                <div className="doctor-form">

                  <div className='Add_doc-div'>
                    <label>Medicine Name</label>
                    <input
                      type="text"
                      name='medname' value={medicine.medname}
                      placeholder='Medicine Name'
                      onChange={handleChange} required
                    />
                  </div>

                  <div className='Add_doc-div'>
                    <label>Price</label>
                    <input
                      type="number"
                      name="medprice" value={medicine.medprice}
                      placeholder='Price'
                      onChange={handleChange} required
                    />
                  </div>
                  <div className='Add_doc-div'>
                    <label>Stock</label>
                    <input
                      type="number"
                      name="medstock" value={medicine.medstock}
                      placeholder='Stock'
                      onChange={handleChange} required
                    />
                  </div>

                  <div className='Add_doc-div'>
                    <label>Manufacturer</label>
                    <input
                      type="text"
                      name="medmanufacturer" value={medicine.medmanufacturer}
                      placeholder='Manufacturer'
                      onChange={handleChange} required
                    />
                  </div>

                  <div className='Add_doc-div'>
                    <label>Manufacture Date</label>
                    <input
                      type="date"
                      name="medmfd" value={medicine.medmfd}
                      onChange={handleChange} required
                    />
                  </div>
                  <div className='Add_doc-div'>
                    <label>Expiry Date</label>
                    <input
                      type="date"
                      name="medexp" value={medicine.medexp}
                      onChange={handleChange} required
                    />
                  </div>

                  <div className='Add_doc-div'>
                    <label>Batch Number</label>
                    <input
                      type="text"
                      name="medbatchnumber" value={medicine.medbatchnumber}
                      placeholder='Batch Number'
                      onChange={handleChange}
                    />
                  </div>



                  <div className='Add_doc-div'>
                    <label>Description</label>
                    <input
                      type="text"
                      name="meddescription" value={medicine.meddescription}
                      placeholder='Description'
                      onChange={handleChange}
                    />
                  </div>

                  <div className='Add_doc-div'>
                    <label>Image</label>
                    <input type="file" name="medimage" onChange={handleChange} />
                  </div>


                </div>

                <button type='submit'>Add Stock</button>
              </form>
            </div>
          </div>
        ) : <div className='adddoc_top'>
          <div className='Add_doctors'>
            <form onSubmit={updatedSubmit}>
              <div className="doctor-form">

                <div className='Add_doc-div'>
                  <label>Medicine Name</label>
                  <select
                    name="medname"
                    value={selectedMedicineName}
                    onChange={handleMedicineSelect}
                    required >
                    <option value="">Select Medicine</option>
                    {medicinedetails.map((med) => (
                      <option
                        key={med.medicinename}
                        value={med.medicinename}>
                        {med.medicinename}
                      </option>
                    ))}
                  </select>
                </div>

                <div className='Add_doc-div'>
                  <label>Price</label>
                  <input
                    type="number"
                    name="price"
                    value={selectedMedicine?.price || ""}
                    onChange={handleInputChange}

                  />
                </div>

                <div className='Add_doc-div'>
                  <label>Current Stock</label>
                  <input
                    type="number"
                    name="stock"
                    value={selectedMedicine?.stock || ""}
                    onChange={handleInputChange}

                  />
                </div>

                <div className='Add_doc-div'>
                  <label>Manufacturer</label>
                  <input
                    type="text"
                    name="manufa"
                    value={selectedMedicine?.manufa || ""}
                    onChange={handleInputChange}

                  />
                </div>

                <div className='Add_doc-div'>
                  <label>Manufacture Date</label>
                  <input
                    type="date"
                    name="mfd"
                    value={selectedMedicine?.mfd || ""}
                    onChange={handleInputChange}

                  />
                </div>

                <div className='Add_doc-div'>
                  <label>Expiry Date</label>
                  <input
                    type="date"
                    name="exp"
                    value={selectedMedicine?.exp || ""}
                    onChange={handleInputChange}

                  />
                </div>

                <div className='Add_doc-div'>
                  <label>Batch Number</label>
                  <input
                    type="text"
                    name="batch"
                    value={selectedMedicine?.batch || ""}
                    onChange={handleInputChange}

                  />
                </div>

                <div className='Add_doc-div'>
                  <label>Description</label>
                  <input
                    type="text"
                    name="descrip"
                    value={selectedMedicine?.descrip || ""}
                    onChange={handleInputChange}

                  />
                </div>

              </div>

              <button type="submit">Update Stock</button>
            </form>

          </div>
        </div>}
      </div>

    </div>

   


  )
}

export default Stock
