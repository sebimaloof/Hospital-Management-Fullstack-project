import { React, useState } from 'react'
import '../../Styles/Layout.css';
import { Link, Outlet } from 'react-router-dom'
import { CiBoxList } from "react-icons/ci";
import { FaUserDoctor } from "react-icons/fa6";
import { GoPersonFill } from "react-icons/go";
import { MdPersonalVideo } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import { useOutletContext } from "react-router-dom";

function Hospital() {
  const { showSidebar, setShowSidebar } = useOutletContext()

  const [open, setOpen] = useState(null);

  const toggleDropdown = (menu) => {
    setOpen(open === menu ? null : menu);

  };
  return (
    <div className='hospital'  >

      {showSidebar && (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Close sidebar"
          onClick={() => setShowSidebar(false)}
        />
      )}

      <div className={showSidebar?'hospitaljsx opend' : 'hospitaljsx closed'}  >
        <div className="sidebar-inner">

          <h5 style={{minWidth:'219px'}}>Hospital Management</h5>
          <div>
            <div className='hospital_dep' onClick={() => toggleDropdown('department')}>
              <div className='hospital_dep_sec'><CiBoxList size={20} /><p>Department</p></div><IoIosArrowDown className={`arrow ${open === 'department' ? "rotate" : ""}`} />
            </div>
            {open === 'department' ? (
              <div className='dropdown_menu'>
                <Link to='department'><p>Department Datas</p></Link>
                <Link to='departmentform'><p>Department Form</p></Link>
              </div>
            ) : null}
          </div>
          <div>
            <div className='hospital_dep' onClick={() => toggleDropdown('doctor')}>
              <div className='hospital_dep_sec'><FaUserDoctor size={20} /><p>Doctors</p></div><IoIosArrowDown className={`arrow ${open === 'doctor' ? "rotate" : ""}`} />
            </div>
            {open === 'doctor' ? (
              <div className='dropdown_menu'>
                <Link to='doctorslist'><p>Doctor's Details</p></Link>
                <Link to='adddoctors'><p>Add Doctor's</p></Link>
              </div>
            ) : null}
          </div>

          <div>
            <div className='hospital_dep' >
              <div className='hospital_dep_sec'><Link to='patiant'><GoPersonFill size={20} /><p>Patiants</p></Link></div>
            </div>

          </div>

          <div>
            <div className="hospital_dep">
              <Link to='addappoinment'><MdPersonalVideo size={20} /><p>Appoinments</p></Link><br />
            </div>

          </div>
        </div>
      </div>
      <div className="sample">
        <div className='hospitaloutlet'  >
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default Hospital


