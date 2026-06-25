import React from 'react'
import { Link, Outlet, useOutletContext } from 'react-router-dom'

function Pharmacy() {
    const { showSidebar, setShowSidebar } = useOutletContext();

    return (
        <div className='pharmacy'>
            {showSidebar && (
                <button
                    type="button"
                    className="sidebar-backdrop"
                    aria-label="Close sidebar"
                    onClick={() => setShowSidebar(false)}
                />
            )}

            <div className={showSidebar ? 'pharmacyjsx opend' : 'pharmacyjsx closed'} >
                <div className="sidebar-inner">
                    <h5>Pharmacy</h5>
                    <div>
                        <div className="hospital_dep">
                            <Link to='medicine'><p>Medicines</p></Link><br />
                        </div>
                    </div>

                    <div>
                        <div className="hospital_dep">
                            <Link to='stock'><p>Add Stock</p></Link>
                        </div>
                    </div>
                    <div>
                        <div className="hospital_dep">
                            <Link to='sale'><p>Sale</p></Link>
                        </div>
                    </div>

                    <br />
                </div>

            </div>
            <div className='pharmacyoutlet'>
                <Outlet />
            </div>

        </div>
    )
}

export default Pharmacy
