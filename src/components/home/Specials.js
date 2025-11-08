import React from "react";
import Menu1 from "../../assets/menu-1.jpg";
import Menu2 from "../../assets/menu-2.jpg";
import Menu3 from "../../assets/menu-3.jpg";

const Specials = () => {
  const specialItems = [
    {
      image: Menu1,
      title: "Greek Salad",
      description: "Fresh cucumbers, crispy lettuce, tomatoes, and olives.",
      price: "$12.99",
      alt: "Fresh Greek Salad",
    },
    {
      image: Menu2,
      title: "Bruschetta",
      description: "Grilled bread with garlic, tomatoes, and fresh basil.",
      price: "$9.99",
      alt: "Homemade Bruschetta",
    },
    {
      image: Menu3,
      title: "Lemon Dessert",
      description: "Our famous lemon cake with a sweet and tangy flavor.",
      price: "$7.99",
      alt: "Lemon Dessert",
    },
  ];

  return (
    <section className="specials" aria-label="Special menu items">
      <h2>Today's Specials</h2>
      <div className="specials-grid">
        {specialItems.map((item, index) => (
          <article key={index} className="special-card">
            <img src={item.image} alt={item.alt} />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <span className="price">{item.price}</span>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Specials;
