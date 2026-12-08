import React from "react";
import { FaArrowRight } from "react-icons/fa";

const categories = [
  {
    name: "Fresh Vegetables",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500",
    count: "Explore vegetables",
  },
  {
    name: "Fresh Fruits",
    image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=500",
    count: "Explore fruits",
  },
  {
    name: "Dairy Products",
    image: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=500",
    count: "Explore dairy",
  },
  {
    name: "Organic Groceries",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500",
    count: "Explore groceries",
  },
];

function Categories() {
  return (
    <section className="categories-section">
      <div className="section-heading">
        <span>OUR CATEGORIES</span>
        <h2>Shop By Category</h2>
        <p>Discover the best natural products for your family.</p>
      </div>

      <div className="category-grid">
        {categories.map((category, index) => (
          <div className="category-card" key={index}>
            <img src={category.image} alt={category.name} />

            <div className="category-info">
              <h3>{category.name}</h3>
              <p>{category.count}</p>
              <FaArrowRight />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;
