import React, { useState, useEffect } from 'react'
import '../../Styles/Layout.css';
import hospitalLogo from '../../images/hospitallogo.avif';
import { CgProfile } from "react-icons/cg";
import Leftcontent from './Leftcontent'
import { Link, Outlet, useLocation } from 'react-router-dom'
import Profile from './Profile';


function Layout() {

  const [open, setOpen] = useState(null)
  const hello = (data) => {
    setOpen(open === data ? null : data)
  }

  const [showSidebar, setShowSidebar] = useState(() => window.innerWidth > 992);
  const location = useLocation();

  useEffect(() => {
    if (window.innerWidth <= 992) {
      setShowSidebar(false);
    }
  }, [location.pathname]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 992) {
        setShowSidebar(true);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  
  return (
    <div className='layout'  >
      <div className='layoutjsx' >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div>
            <img src={hospitalLogo} alt="Hospital" className="layout-logo" />
          </div>
          <Leftcontent showSidebar={showSidebar} setShowSidebar={setShowSidebar} />
        </div>
        <div className='profile' style={{ paddingBottom: '30px', color: '#526484' }}>
          <Link><CgProfile size={30} onClick={() => hello('profile')} /></Link>

          <div className="pro_data">
            {open && (
              <Profile />
            )}
          </div>

        </div>
      </div>
      <div className='layouto_outlet'>
        <Outlet context={{ showSidebar, setShowSidebar }} />
      </div>

    </div>
  )
}

export default Layout
