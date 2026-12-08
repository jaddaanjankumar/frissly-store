import React from "react";
import { FaLeaf, FaTruck, FaShieldAlt, FaHeart } from "react-icons/fa";

const benefits = [
  {
    icon: <FaLeaf />,
    title: "100% Organic",
    description: "Carefully selected natural products.",
  },
  {
    icon: <FaTruck />,
    title: "Fast Delivery",
    description: "Fresh groceries delivered to your door.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Quality Products",
    description: "Quality checked for your satisfaction.",
  },
  {
    icon: <FaHeart />,
    title: "Healthy Lifestyle",
    description: "Good food for a healthier family.",
  },
];

function WhyChooseUs() {
  return (
    <section className="benefits-section">
      <div className="section-heading">
        <span>WHY FRISSLY</span>
        <h2>Why Choose Us?</h2>
        <p>We care about your health and happiness.</p>
      </div>

      <div className="benefits-grid">
        {benefits.map((item, index) => (
          <div className="benefit-card" key={index}>
            <div className="benefit-icon">{item.icon}</div>

            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;
