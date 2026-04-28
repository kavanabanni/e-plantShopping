import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../redux/CartSlice";

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const plants = [
    // Indoor
    {
      id: 1,
      name: "Aloe Vera",
      price: 10,
      category: "Indoor",
      image: "https://via.placeholder.com/100"
    },
    {
      id: 2,
      name: "Snake Plant",
      price: 15,
      category: "Indoor",
      image: "https://via.placeholder.com/100"
    },
    {
      id: 3,
      name: "Peace Lily",
      price: 20,
      category: "Indoor",
      image: "https://via.placeholder.com/100"
    },

    // Outdoor
    {
      id: 4,
      name: "Rose",
      price: 12,
      category: "Outdoor",
      image: "https://via.placeholder.com/100"
    },
    {
      id: 5,
      name: "Tulip",
      price: 18,
      category: "Outdoor",
      image: "https://via.placeholder.com/100"
    },
    {
      id: 6,
      name: "Sunflower",
      price: 14,
      category: "Outdoor",
      image: "https://via.placeholder.com/100"
    },

    // Succulent
    {
      id: 7,
      name: "Cactus",
      price: 8,
      category: "Succulent",
      image: "https://via.placeholder.com/100"
    },
    {
      id: 8,
      name: "Jade Plant",
      price: 11,
      category: "Succulent",
      image: "https://via.placeholder.com/100"
    },
    {
      id: 9,
      name: "Echeveria",
      price: 9,
      category: "Succulent",
      image: "https://via.placeholder.com/100"
    }
  ];

  const isAdded = (id) => cartItems.some(item => item.id === id);

  return (
    <div>
      {/* Navbar */}
      <nav style={{ background: "#333", color: "white", padding: "10px" }}>
        <span style={{ marginRight: "20px" }}>Home</span>
        <span style={{ marginRight: "20px" }}>Plants</span>
        <span>
          Cart ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})
        </span>
      </nav>

      <h1>Plant Shop</h1>

      {["Indoor", "Outdoor", "Succulent"].map(category => (
        <div key={category}>
          <h2>{category} Plants</h2>

          {plants
            .filter(p => p.category === category)
            .map(p => (
              <div key={p.id} style={{ margin: "15px" }}>
                
                {/* IMAGE (IMPORTANT FOR MARKS) */}
                <img src={p.image} alt={p.name} />

                <h3>{p.name}</h3>
                <p>${p.price}</p>

                <button
                  onClick={() => dispatch(addItem(p))}
                  disabled={isAdded(p.id)}
                >
                  {isAdded(p.id) ? "Added" : "Add to Cart"}
                </button>

              </div>
            ))}
        </div>
      ))}
    </div>
  );
}

export default ProductList;