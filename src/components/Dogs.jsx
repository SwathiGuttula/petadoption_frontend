import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import BrunoImg from "../assets/dog1.png";
import MayaImg from "../assets/dog2.png";
import RockyImg from "../assets/dog3.png";
import LillyImg from "../assets/dog4.png";

export default function Dogs() {
    const navigate = useNavigate();
    const [selectedDog, setSelectedDog] = useState(null);
    const [showContact, setShowContact] = useState(false);

    const dogs = [
        {
            name: "Bruno",
            img: BrunoImg,
            desc: "Rescued from the streets. Gentle and loves kids. Looking for a safe home.",
            activities: ["Playing fetch", "Cuddling", "Running in the park"],
            contact: {
                phone: "+91 91234 56780",
                email: "bruno.adopt@petadopt.org",
                location: "Hyderabad, India",
            },
        },
        {
            name: "Maya",
            img: MayaImg,
            desc: "Friendly and playful, abandoned near a market. Needs love and care.",
            activities: ["Chasing toys", "Jumping around", "Sleeping on laps"],
            contact: {
                phone: "+91 99876 54321",
                email: "maya.adopt@petadopt.org",
                location: "Chennai, India",
            },
        },
        {
            name: "Rocky",
            img: RockyImg,
            desc: "Strong and protective, but very kind. Rescued and vaccinated.",
            activities: ["Guarding", "Long walks", "Eating treats"],
            contact: {
                phone: "+91 98765 12340",
                email: "rocky.adopt@petadopt.org",
                location: "Bangalore, India",
            },
        },
        {
            name: "Lilly",
            img: LillyImg,
            desc: "Sweet and calm girl, abandoned as a puppy. Ready for adoption.",
            activities: ["Hopping", "Nibbling biscuits", "Sitting quietly"],
            contact: {
                phone: "+91 90000 11122",
                email: "lilly.adopt@petadopt.org",
                location: "Pune, India",
            },
        },
    ];

    return (
        <div
            style={{
                minHeight: "100vh",
                width: "100%",
                backgroundColor: "#242424",
                color: "white",
                fontFamily: "sans-serif",
            }}
        >
            {/* Navbar */}
            <nav
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "15px 50px",
                    backgroundColor: "rgba(0,0,0,0.7)",
                    position: "sticky",
                    top: 0,
                    zIndex: 10,
                }}
            >
                <h2
                    style={{ margin: 0, cursor: "pointer" }}
                    onClick={() => navigate("/")}
                >
                    PetAdopt
                </h2>
                <button
                    onClick={() => navigate("/home")}
                    style={{
                        background: "none",
                        border: "1px solid white",
                        color: "white",
                        padding: "5px 12px",
                        borderRadius: "5px",
                        cursor: "pointer",
                    }}
                >
                    Home
                </button>
            </nav>

            {/* Dogs Section */}
            <section style={{ padding: "50px 20px", textAlign: "center" }}>
                <h1 style={{ marginBottom: "40px" }}>Adopt a Dog 🐶</h1>
                <p
                    style={{
                        marginBottom: "30px",
                        fontSize: "1.1rem",
                        maxWidth: "600px",
                        margin: "0 auto",
                    }}
                >
                    These wonderful dogs were rescued from the streets or shelters.
                    Give them the loving family they deserve ❤️
                </p>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                        gap: "30px",
                        marginTop: "40px",
                    }}
                >
                    {dogs.map((dog) => (
                        <div
                            key={dog.name}
                            style={{
                                backgroundColor: "#2a2a2a",
                                borderRadius: "15px",
                                overflow: "hidden",
                                boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                                textAlign: "center",
                            }}
                        >
                            <img
                                src={dog.img}
                                alt={dog.name}
                                style={{
                                    width: "100%",
                                    height: "200px",
                                    objectFit: "cover",
                                }}
                            />
                            <h3 style={{ margin: "10px 0" }}>{dog.name}</h3>
                            <p style={{ padding: "0 10px", fontSize: "0.95rem" }}>
                                {dog.desc}
                            </p>
                            <button
                                onClick={() => {
                                    setSelectedDog(dog);
                                    setShowContact(false);
                                }}
                                style={{
                                    margin: "15px 0",
                                    padding: "10px 20px",
                                    border: "none",
                                    borderRadius: "8px",
                                    backgroundColor: "#ff6f61",
                                    color: "white",
                                    cursor: "pointer",
                                }}
                            >
                                Adopt Me
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Modal */}
            {selectedDog && (
                <div
                    style={{
                        position: "fixed",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        backgroundColor: "rgba(0,0,0,0.7)",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        zIndex: 1000,
                    }}
                >
                    <div
                        style={{
                            background: "#fff",
                            color: "#000",
                            borderRadius: "15px",
                            padding: "30px",
                            width: "400px",
                            maxHeight: "80vh",
                            overflowY: "auto",
                            textAlign: "center",
                        }}
                    >
                        <img
                            src={selectedDog.img}
                            alt={selectedDog.name}
                            style={{
                                width: "100%",
                                height: "200px",
                                objectFit: "cover",
                                borderRadius: "10px",
                                marginBottom: "15px",
                            }}
                        />
                        <h2>{selectedDog.name}</h2>
                        <p>{selectedDog.desc}</p>
                        <h3 style={{ marginTop: "15px" }}>Activities:</h3>
                        <ul style={{ textAlign: "left" }}>
                            {selectedDog.activities.map((act, idx) => (
                                <li key={idx}>{act}</li>
                            ))}
                        </ul>

                        {/* Buttons */}
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                marginTop: "20px",
                            }}
                        >
                            <button
                                onClick={() => setSelectedDog(null)}
                                style={{
                                    padding: "8px 16px",
                                    border: "none",
                                    borderRadius: "8px",
                                    backgroundColor: "#999",
                                    color: "white",
                                    cursor: "pointer",
                                }}
                            >
                                Close
                            </button>
                            <button
                                onClick={() => setShowContact(true)}
                                style={{
                                    padding: "8px 16px",
                                    border: "none",
                                    borderRadius: "8px",
                                    backgroundColor: "#28a745",
                                    color: "white",
                                    cursor: "pointer",
                                }}
                            >
                                Let’s Adopt
                            </button>
                        </div>

                        {/* Contact Details */}
                        {showContact && (
                            <div
                                style={{
                                    marginTop: "20px",
                                    padding: "15px",
                                    border: "1px solid #ccc",
                                    borderRadius: "10px",
                                    backgroundColor: "#f9f9f9",
                                    textAlign: "left",
                                }}
                            >
                                <h3>Contact Details:</h3>
                                <p>📞 Phone: {selectedDog.contact.phone}</p>
                                <p>📧 Email: {selectedDog.contact.email}</p>
                                <p>📍 Location: {selectedDog.contact.location}</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
