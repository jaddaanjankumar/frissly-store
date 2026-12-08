import { Link } from "react-router-dom";

function Home() {
  const categories = [
    {
      id: 1,
      name: "Fruits",
      image:
        "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=500",
    },
    {
      id: 2,
      name: "Vegetables",
      image:
        "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500",
    },
    {
      id: 3,
      name: "Dairy",
      image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500",
    },
    {
      id: 4,
      name: "Organic",
      image:
        "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500",
    },
  ];

  return (
    <div className="home">
      <section className="categories" id="categories">
        <h2>Shop By Category</h2>

        <p className="section-description">
          Explore our fresh and organic collections
        </p>

        <div className="category-grid">
          {categories.map((item) => (
            <div className="category-card" key={item.id}>
              <img src={item.image} alt={item.name} />

              <h3>{item.name}</h3>

              <Link
                to={`/products?category=${encodeURIComponent(item.name)}`}
                className="explore-button"
              >
                Explore Now →
              </Link>
            </div>
          ))}
        </div>
      </section>
      <section className="about-bottom">
        <h2>Eat Fresh. Live Healthy.</h2>
        <p>Thank you for choosing Frissly!</p>
      </section>
    </div>
  );
}

export default Home;
