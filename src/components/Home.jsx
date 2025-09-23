import React from "react";
import { useNavigate } from "react-router-dom";
import DogImg from "../assets/dog-main.png";
import CatImg from "../assets/cat-main.png";
import BirdImg from "../assets/bird-main.png";
import RabbitImg from "../assets/rabbit-main.png";
import "./Home.css";
import Navbar from "./Navbar";

export default function Home() {
    const navigate = useNavigate();

    const pets = [
        { name: "Dog", img: DogImg, route: "/dogs" },
        { name: "Cat", img: CatImg, route: "/cats" },
        { name: "Bird", img: BirdImg, route: "/birds" },
        { name: "Rabbit", img: RabbitImg, route: "/rabbits" },
    ];

    return (
        <div className="home-container">
            <Navbar />

            {/* Hero Section */}
            <div className="hero">
                <div className="overlay"></div>
                <div className="hero-content">
                    <h1>Find Your Perfect Pet 🐾</h1>
                    <p>
                        "Saving one animal will not change the world, but surely for that one
                        animal, the world will change."
                    </p>
                    <p>
                        Explore dogs, cats, birds, rabbits and more. Give them a loving home.
                    </p>
                </div>
            </div>

            {/* Pets Section */}
            <section className="pets-section">
                <h2>Types of Pets</h2>
                <div className="pets-grid">
                    {pets.map((pet) => (
                        <div
                            key={pet.name}
                            onClick={() => navigate(pet.route)}
                            className="pet-card"
                        >
                            <img src={pet.img} alt={pet.name} />
                            <h3>{pet.name}</h3>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
