import menu1 from '../assets/menu1.avif';
import menu2 from '../assets/menu2.avif';
import menu3 from '../assets/menu3.avif';
import menu4 from '../assets/menu4.avif';
import menu5 from '../assets/menu5.avif';
import menu6 from '../assets/menu6.avif';
import menu7 from '../assets/menu7.jpg';
import menu8 from '../assets/menu8.jpg';

function Menu() {
  const menuItems = [
    { img: menu1, name: "Zinger Burger" },
    { img: menu2, name: "Cheese Burst" },
    { img: menu3, name: "Beef Supreme" },
    { img: menu4, name: "Classic Veg" },
    { img: menu5, name: "Double Patty" },
    { img: menu6, name: "Spicy Chicken" },
    { img: menu7, name: "Grilled Delight" },
    { img: menu8, name: "Crispy Combo" },
  ];

  return (
    <div className="page">
      <h1>Our Menu</h1>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "20px",
        marginTop: "20px"
      }}>
        {menuItems.map((item, index) => (
          <div key={index} style={{ textAlign: "center" }}>
            <img
  src={item.img}
  alt={item.name}
  className="burger-img"
  style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "10px" }}
/>
            <p style={{ marginTop: "10px", fontWeight: "bold" }}>{item.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;
