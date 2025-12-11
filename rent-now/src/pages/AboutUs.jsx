import React, { useRef, useState, useEffect } from "react";
// import "../css/about.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
// import missionImg from "../assets/mission2.jpg";
// import aboutImg from "../assets/about.png";
// import visionImg from "../assets/vision.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeftLong, faArrowRightLong } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";

const AboutUs = () => {
  const navigate = useNavigate();

  const whyChoose = [
    { emoji: "✅", title: "100% Verified PGs", desc: "Every PG listed on Rent Now is carefully verified for safety, cleanliness, and reliability, giving you complete peace of mind when choosing a comfortable and secure place to stay." },
    { emoji: "👥", title: "Trusted by Users", desc: "Thousands of students and professionals trust Rent Now for their accommodation needs because of our transparent listings, verified reviews, and consistent service quality across all PGs." },
    { emoji: "💻", title: "Seamless Booking", desc: "Rent Now offers an easy online booking system that allows you to quickly search, compare, and reserve your preferred PG in just a few simple clicks, saving time and effort." },
    { emoji: "⚡", title: "Fast Support", desc: "Our dedicated support team responds promptly to any queries, complaints, or booking issues, ensuring a smooth and hassle-free experience for all users throughout their stay." },
    { emoji: "🏠", title: "Comfortable Rooms", desc: "All PGs on Rent Now offer well-maintained, comfortable rooms with essential amenities, ensuring a cozy and convenient living experience for students and working professionals alike." },
    { emoji: "💰", title: "Affordable Pricing", desc: "Rent Now provides PGs and accommodations at competitive and transparent pricing, helping you find budget-friendly options without compromising on safety, hygiene, or convenience." },
    { emoji: "📍", title: "Prime Locations", desc: "Our PG listings are available in prime locations close to colleges, offices, and public transport, making commuting easier and ensuring you stay connected with the city." },
    { emoji: "🛡️", title: "Safe & Secure", desc: "Security is our priority: every PG has proper safety measures including CCTV, guards, and secure entry, giving you peace of mind throughout your stay." },
    { emoji: "🧹", title: "Hygienic Environment", desc: "All PGs maintain cleanliness standards with regular housekeeping, sanitized common areas, and hygienic rooms, providing a healthy and comfortable living environment for everyone." },
    { emoji: "📞", title: "24/7 Assistance", desc: "Our support team is available 24/7 to assist with booking issues, complaints, or guidance, ensuring a smooth, stress-free experience for all tenants at all times." }
  ];

  // Scroll logic for arrows
  const scrollRef = useRef(null);
  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);

  const scroll = (direction) => {
    const el = scrollRef.current;
    const scrollAmount = 300;
    if (direction === "left") {
      el.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      el.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const checkScroll = () => {
    const el = scrollRef.current;
    setIsAtStart(el.scrollLeft === 0);
    setIsAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth);
  };

  useEffect(() => {
    const el = scrollRef.current;
    el.addEventListener("scroll", checkScroll);
    checkScroll();
    return () => el.removeEventListener("scroll", checkScroll);
  }, []);

  return (
    <>
      <Navbar />

      {/* About Section */}
      <div className="about-section">
        <div className="about-top">
          <div className="about-text">
            <p className="about-subtitle">ABOUT US</p>
            <h1>
              Welcome to Rent Now – <span className="highlight">Your Trusted Platform</span> for hassle-free <br /> PG booking and management.
            </h1>
            <p className="about-description">
              Our goal is to simplify the process of finding and managing Paying Guest (PG) accommodations for students and professionals.
              <br />
              We aim to connect PG owners and tenants on a digital platform that ensures transparency, convenience, and trust.
            </p>

            <button className="about-btn" onClick={() => navigate("/pg-filter")}>
              Explore PGs
            </button>
          </div>

          <div className="about-image">
            <img src={""} alt="About RentNow" />
          </div>
        </div>
      </div>

      {/* Why Choose Rent Now Section */}
      <div className="why-choose-section">
        <div className="why-choose-container">
          <h2 className="why-heading">Why Choose Rent Now?</h2>

          <div className="why-wrapper">
            {!isAtStart && (
              <button className="arrow left" onClick={() => scroll("left")}>
                <FontAwesomeIcon icon={faArrowLeftLong} className="f-30" />
              </button>
            )}

            <div className="why-cards" ref={scrollRef}>
              {whyChoose.map((item, index) => (
                <div className="why-card" key={index}>
                  <div className="emoji">{item.emoji}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>

            {!isAtEnd && (
              <button className="arrow right" onClick={() => scroll("right")}>
                <FontAwesomeIcon icon={faArrowRightLong} className="f-30" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="about-section">
        <div className="mission-vision">
          <div className="mission-block">
            <div className="mission-text">
              <h2>Our Mission</h2>
              <p>
                Our mission is to revolutionize the way students and professionals find and manage Paying Guest (PG) accommodations. We aim to provide a secure, transparent, and user-friendly digital platform that simplifies the entire process—from searching and booking verified PGs to managing complaints and reviews. By connecting tenants and PG owners efficiently, we ensure a seamless experience that prioritizes safety, convenience, and trust.
              </p>
            </div>
            <div className="mission-image">
              <img src={""} alt="Our Mission" />
            </div>
          </div>

          <div className="vision-block">
            <div className="vision-image">
              <img src={""} alt="Our Vision" />
            </div>
            <div className="vision-text">
              <h2>Our Vision</h2>
              <p>
                Our vision is to become the most trusted and preferred platform for PG accommodations, where finding a safe, comfortable, and affordable living space is effortless for everyone. We aim to continuously innovate and improve our services, setting new standards of convenience, transparency, and reliability in the rental ecosystem, while empowering students and professionals to feel at home wherever they stay.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default AboutUs;
