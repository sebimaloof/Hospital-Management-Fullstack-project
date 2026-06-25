import React from 'react'
import { Link } from 'react-router-dom'
import { GiMedicines } from "react-icons/gi";
import { RxDashboard } from "react-icons/rx";
import { FaArrowRightArrowLeft } from "react-icons/fa6";

function Leftcontent({ setShowSidebar,showSidebar }) {
    return (
        <div>
            <div title="Toggle sidebar" style={{ marginBottom: '30px' }} onClick={() => setShowSidebar(prev => !prev)}>
                <FaArrowRightArrowLeft size={30}
                    style={{
                        transform: showSidebar ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.3s ease',color: 'grey'
                    }} />
            </div>
            <div className='left_content'>
                <Link to='/hospital'><RxDashboard size={30} onClick={() => setShowSidebar(prev => !prev)} /></Link><br /><br />
                <Link to='/pharmacy'><GiMedicines size={30} /></Link>
            </div>

        </div>
    )
}

export default Leftcontent
