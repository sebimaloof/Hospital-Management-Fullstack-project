import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
    const [form, setForm] = useState({
        username: "",
        password: "",
        role: "doctor",
    });

    const navigate = useNavigate();

    const [error, setError] = useState("");

    const submit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            await axios.post("http://127.0.0.1:8000/SignupView", form);
            console.log("Signup form data:", form);
            navigate("/login");
        }
        catch (err) {
            console.log(err);
            setError(err.response?.data?.error || "Login failed");
        }


    };

    return (
        <div>
            <div className="auth-header">
                <div>
                    <svg width="200" height="50" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stop-color="#0a87e6" />
                                <stop offset="30%" stop-color="#0a87e6" />
                                <stop offset="80%" stop-color="#10c2a0" />
                                <stop offset="100%" stop-color="#0a87e6" />
                            </linearGradient>

                            <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
                                <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#000" flood-opacity="0.35" />
                            </filter>
                        </defs>

                        <rect width="100%" height="100%" fill="transparent" />

                        <text
                            x="50%"
                            y="55%"
                            text-anchor="middle"
                            dominant-baseline="middle"
                            font-family="Playfair Display, Georgia, serif"
                            font-size="65"
                            font-weight="600"
                            letter-spacing="4"
                            fill="url(#goldGradient)"
                            filter="url(#softShadow)">
                            LUXAURE HOSPITAL
                        </text>
                    </svg>
                </div>


            </div>
            <form className="signup-form" onSubmit={submit}>
                <h2>Register</h2>
                        {error && <p style={{ color: "red" }}>{error}</p>}


                <input
                    placeholder="Username"
                    onChange={(e) => setForm({ ...form, username: e.target.value })}
                />

                <input
                    type="password"
                    placeholder="Password"
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                />

                <select onChange={(e) => setForm({ ...form, role: e.target.value })}>
                    <option value="doctor">Doctor</option>
                    <option value="pharmacy">Pharmacy Staff</option>
                    <option value="admin">Admin</option>
                </select>

                <button type="submit">Create Account</button>
            </form><br />
            <div className="auth-footer signuptologin">
                <div><p>You already have account</p></div>
                <div><Link to='/login'>login</Link></div>
            </div>
        </div>

    );
}
