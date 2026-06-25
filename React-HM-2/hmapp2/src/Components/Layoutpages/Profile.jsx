import React from "react";
import { getLoggedInUser, logout } from "../../auth";
import { useNavigate } from "react-router-dom";
// admin : sebiadmin pass:adminsebi

function Profile() {
    const user = getLoggedInUser();
    const navigate = useNavigate();


    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className="Pro">
            {/* <div> */}
                <div className="pro_div" >
                    {user && (
                        <div>
                            <p>Username: {user.username}</p>
                            <p>Role: {user.role}</p>
                        </div>
                    )}
                </div>

              
                <div
                    className="pro_div"
                    style={{
                        background: "grey",
                        margin: "0px 10px",
                        borderRadius: "10px",
                        textAlign: "center",
                        fontWeight: "500",
                        color: "white",
                        cursor: "pointer",
                    }}
                    onClick={handleLogout}
                >
                    LogOut
                </div>
            
        </div>
    );
}

export default Profile;
