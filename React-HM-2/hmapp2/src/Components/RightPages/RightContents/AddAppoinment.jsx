import axios from 'axios'
import React, { useEffect, useState } from 'react'


export default function AddAppoinment() {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [events, setEvents] = useState({});
    const [selectedDate, setSelectedDate] = useState(null);



    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();

    const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
    const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

    const [apposhow, setShow] = useState(null)

    const show = (id) => {
        setShow(apposhow === id ? null : id)
    }


    const [active, setActive] = useState([]);

    const change = (id) => {
        setActive((prev) => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
    }




    const [department, setDepartment] = useState([])

    const groupedDepartments = Object.values(
        department.reduce((acc, doctor) => {
            const depName = doctor.department;

            if (!acc[depName]) {
                acc[depName] = {
                    name: depName,
                    doctors: []
                };
            }

            acc[depName].doctors.push({
                id: doctor.id,
                firstname: doctor.firstname,
                lastname: doctor.lastname
            });

            return acc;
        }, {})

    );

    const [selectedDepartment, setSelectedDepartment] = useState("");

    const [appoinment, setAppoinment] = useState({
        patientname: '',
        patientphone: '',
        department: '',
        doctorName: '',
        time: '',

    })
    const [appoget, setAppoget] = useState([])
    console.log(appoget)

// delete appoinment (done button)
    const done = (id) => {
        axios
            .delete(`http://127.0.0.1:8000/appoinmentDelete/${id}`)
            .then(() => {
                setAppoget(prev =>
                    prev.filter(item => item.id !== id)
                );
            })
            .catch(err => console.error(err));
    };


    const handleChange = (e) => {
        const { name, value } = e.target;
        setAppoinment(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const selectDate = (dateKey) => {
        setSelectedDate(dateKey);
        setAppoinment(prev => ({
            ...prev,
            date: dateKey
        }));
    };





    const handlesubmit = (e) => {
        e.preventDefault()
        axios.post('http://127.0.0.1:8000/appoinmentPost', appoinment)
            .then(res => {
                setAppoinment({
                    patientname: '',
                    patientphone: '',
                    department: '',
                    doctorName: '',
                    time: '',

                });
                // no need page refresh.automatically refresh page 
                axios.get('http://127.0.0.1:8000/appoinmentGet')
                    .then(res => setAppoget(res.data))
                    .catch(err => console.error(err));

            })
            .catch(err => console.error(err))


    }

    useEffect(() => {
        axios.get('http://127.0.0.1:8000/appoinmentGet')
            .then(res => (
                setAppoget(res.data)
            ))

            .catch(err => console.error(err))
    }, [])


    useEffect(() => {
        axios.get('http://127.0.0.1:8000/DoctorsGet/')
            .then(res => setDepartment(res.data))
            .catch(err => console.error(err))
    }, [])

    const filteredAppointments = selectedDate
        ? appoget.filter((x) => x.date === selectedDate)
        : [];


   
    return (
        <div className="app-container">
            {/* CALENDAR */}
            <div className="calendar-container">
                <div className="calendar-header">
                    <button onClick={prevMonth}>❮</button>
                    <h1>{months[month]} {year}</h1>
                    <button onClick={nextMonth}>❯</button>
                </div>

                <div className="calendar">
                    <div className="weekdays">
                        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(d => (
                            <div key={d}>{d}</div>
                        ))}
                    </div>

                    <div className="days">
                        {[...Array(firstDay)].map((_, i) => (
                            <div key={`e${i}`} className="empty"></div>
                        ))}

                        {[...Array(lastDate)].map((_, i) => {
                            const day = i + 1;
                            const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                            const today = new Date();

                            return (
                                <div
                                    key={day}
                                    className={`day ${day === today.getDate() &&
                                        month === today.getMonth() &&
                                        year === today.getFullYear()
                                        ? "today"
                                        : ""
                                        }`}
                                    onClick={() => selectDate(key)}
                                >
                                    {day}
                                    {events[key] && <span className="event-dot"></span>}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* RIGHT SIDE PANEL */}
            {selectedDate && (
                <div className="side-panel">

                    {/*  */}
                    <div className="appointment-container">
                        <div className="appointment-card">
                            <h3 style={{ marginBottom: '-10px' }}>Add Appointment</h3>
                            <p className="selected-date" >{selectedDate}</p>

                            <form className="appointment-form" onSubmit={handlesubmit}>
                                <input type="text" placeholder="Patient Name" name='patientname' value={appoinment.patientname} onChange={handleChange} />
                                <input type="text" placeholder="Patient Phonenumber" name='patientphone' value={appoinment.patientphone} onChange={handleChange} />

                                <select name='department' value={appoinment.department} onChange={(e) => { setSelectedDepartment(e.target.value); handleChange(e) }} >
                                    <option value="">Select Department</option>
                                    {groupedDepartments.map((dep) => (

                                        <option key={dep.id} name={dep.name} value={dep.name}>{dep.name}</option>

                                    ))}
                                </select>

                                <select name='doctorName' value={appoinment.doctorName} onChange={handleChange} >
                                    <option value="" disabled={selectedDepartment}>Select Doctor</option>
                                    {groupedDepartments
                                        .find((d) => d.name === selectedDepartment)
                                        ?.doctors.map((doc) => (
                                            <option key={doc.id} name={doc.doctor} value={`${doc.firstname} ${doc.lastname}`} onChange={handleChange}>{doc.firstname} {doc.lastname}</option>
                                        ))}
                                </select>

                                <div className="datetime-row">
                                    <input type="text" placeholder='time' name='time' value={appoinment.time} onChange={handleChange} />
                                </div>

                                <button type="submit">Submit</button>
                            </form>
                        </div>
                    </div>
                    {/*  */}
                    <div style={{ maxWidth: '365px', margin: '0 auto', marginTop: '10px' }}>
                        {filteredAppointments.length === 0 ? (
                            <p>No appointments on this date.</p>
                        ) : (
                            filteredAppointments.map((x) => (
                                <div className={active.includes(x.id) ? "changed" : "change"}
                                    key={x.id}
                                    style={{
                                        border: '1px solid grey',
                                        padding: '10px',
                                        marginBottom: '10px',
                                        borderRadius: '6px'
                                    }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', cursor: 'pointer' }} onClick={() => show(x.id)}>
                                        <div>
                                            <div style={{ display: 'flex' }}>
                                                <div style={{ fontSize: '15px', color: 'grey' }}> Name: </div><div> {x.patientname}</div>
                                            </div>

                                            <div style={{ display: 'flex' }}>
                                                <div style={{ fontSize: '15px', color: 'grey' }}> Time: </div><div> {x.time}</div>
                                            </div>
                                        </div>
                                        <div >
                                            <button onClick={() => done(x.id)}>Done</button>
                                            <button onClick={() => change(x.id)}>Pending</button>
                                        </div>
                                    </div>

                                    {apposhow === x.id && (
                                        <div style={{ marginTop: '8px' }}>
                                            <div style={{ display: 'flex' }}>
                                                <div style={{ fontSize: '15px', color: 'grey' }}>Phone:  </div><div>{x.patientphone}</div>
                                            </div>
                                            <div style={{ display: 'flex' }}>
                                                <div style={{ fontSize: '15px', color: 'grey' }}>Doctor:   </div><div>{x.doctorName}</div>
                                            </div>

                                        </div>
                                    )}
                                </div>
                            ))
                        )}
                    </div>



                </div>
            )}
        </div>
    );
}
