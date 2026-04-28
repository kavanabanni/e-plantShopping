import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../redux/CartSlice";

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const plants = [
    { id: 1, name: "Aloe Vera", price: 10, category: "Indoor" },
    { id: 2, name: "Snake Plant", price: 15, category: "Indoor" },
    { id: 3, name: "Peace Lily", price: 20, category: "Indoor" },
    { id: 4, name: "Rose", price: 12, category: "Outdoor" },
    { id: 5, name: "Tulip", price: 18, category: "Outdoor" },
    { id: 6, name: "Sunflower", price: 14, category: "Outdoor" },
    { id: 7, name: "Cactus", price: 8, category: "Succulent" },
    { id: 8, name: "Jade Plant", price: 11, category: "Succulent" },
    { id: 9, name: "Echeveria", price: 9, category: "Succulent" },
  ];

  const isAdded = (id) => cartItems.some(item => item.id === id);

  return (
    <div>
      <h1>Plant Shop</h1>

      {["Indoor", "Outdoor", "Succulent"].map(category => (
        <div key={category}>
          <h2>{category}</h2>

          {plants.filter(p => p.category === category).map(p => (
            <div key={p.id}>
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