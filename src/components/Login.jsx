import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // Mock registered users
    const registeredUsers = [
        { email: "user1@example.com", password: "12345" },
        { email: "user2@example.com", password: "abcdef" },
    ];

    const handleLogin = (e) => {
        e.preventDefault();

        // Check if email exists in registered users
        const user = registeredUsers.find(u => u.email === email);

        if (user) {
            if (user.password === password) {
                alert("Login Successful!");
                navigate("/home");
            } else {
                alert("Incorrect password!");
            }
        } else {
            // User not registered
            alert("User not registered! Redirecting to Register page.");
            navigate("/register");
        }
    };

    return (
        <div style={{ display: "flex", justifyContent: "center", marginTop: "100px" }}>
            <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", width: "300px" }}>
                <h2>Login</h2>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button type="submit" style={{ marginTop: "15px", padding: "10px", backgroundColor: "#ff6f61", color: "white", border: "none", borderRadius: "5px" }}>
                    Login
                </button>
            </form>
        </div>
    );
}
