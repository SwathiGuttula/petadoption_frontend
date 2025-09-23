import React from "react";
import "./Volunteer.css";

export default function Volunteer() {
    const volunteers = [
        {
            name: "Join Us",
            img: "https://images.unsplash.com/photo-1583337130417-8e7c9d0fdf5b?auto=format&fit=crop&w=800&q=60",
            desc: "Become a volunteer and help pets find loving homes."
        },
        {
            name: "Organize Events",
            img: "https://images.unsplash.com/photo-1603415526960-f21aebf58f3c?auto=format&fit=crop&w=800&q=60",
            desc: "Participate in adoption drives and awareness programs."
        },
        {
            name: "Foster Care",
            img: "https://images.unsplash.com/photo-1561948955-5702c8d8dcf5?auto=format&fit=crop&w=800&q=60",
            desc: "Provide temporary homes for pets until permanent families are found."
        },
    ];

    return (
        <div className="volunteer-container">
            <h1>Volunteer Support</h1>
            <div className="volunteer-grid">
                {volunteers.map((vol, idx) => (
                    <div key={idx} className="vol-card">
                        <img src={vol.img} alt={vol.name} />
                        <h3>{vol.name}</h3>
                        <p>{vol.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
