import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from "react-router-dom";


function Prescription() {

    const { id } = useParams();
    const [patient, setPatient] = useState(null);

    const [prescriptions, setPrescription] = useState([])

    const [selectedImage, setSelectedImage] = useState(null);


    useEffect(() => {
        axios.get(`http://127.0.0.1:8000/addprescriptionGet/${id}/`)
            .then(res => {
                setPrescription(res.data)
            })
            .catch(err => console.error(err))

    }, [id])


    const [note, setNote] = useState("");
    const [image, setImage] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("patient", id);
        formData.append("note", note);
        if (image) formData.append("image", image);

        axios.post("http://127.0.0.1:8000/addprescripton/", formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        })
            .then(res => {
                setNote("");
                setImage(null);

                return axios.get(`http://127.0.0.1:8000/addprescriptionGet/${id}/`);
            })
            .then(res => setPrescription(res.data))

            .catch(err => console.error(err));
    };

    useEffect(() => {
        axios.get(`http://127.0.0.1:8000/PatiantGetByID/${id}/`)
            .then(res => setPatient(res.data))
            .catch(err => console.error(err));
    }, [id]);

    if (!patient) return <p>Loading please wait...</p>;

    return (
        <div className="patient-page">
            <div className="patient-card">
                <h4>Patient Details</h4>
                <p><strong>Name:</strong> {patient.name}</p>
                <p><strong>Age:</strong> {patient.age}</p>
                <p><strong>Phone:</strong> {patient.phone}</p>
                <p><strong>Address:</strong> {patient.address}</p>
            </div>

            <div className="prescription-card">
                <h3>Add New Prescription</h3>
                <form onSubmit={handleSubmit} className="prescription-form">
                    <textarea
                        placeholder="Prescription note"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        required
                    />
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setImage(e.target.files[0])}
                    />
                    <button type="submit">Add Prescription</button>
                </form>
            </div>

            <div className="history-section">
                <h4>Prescription History</h4>

                {prescriptions.map((prescription) => (
                    <div className="history-card" key={prescription.id}>
                        <p className="date">{prescription.consult_date}</p>

                        <div className='image-note'>
                           
                            <div className="image-row">
                                {prescription.images && prescription.images.map(img => (
                                    <img
                                        src={`http://127.0.0.1:8000${img.image}`}
                                        alt="Mall"
                                        className="thumbnail"
                                        onClick={() => setSelectedImage(`http://127.0.0.1:8000${img.image}`)}
                                    />
                                ))}
                                {selectedImage && (
                                    <div className="modal" onClick={() => setSelectedImage(null)}>
                                        <img
                                            src={selectedImage}
                                            alt="Mall Fullscreen"
                                            className="modal-image"
                                            onClick={(e) => e.stopPropagation()}
                                        />
                                    </div>
                                )}
                            </div>
                             <p className="note">{prescription.note}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>

    );

}

export default Prescription

