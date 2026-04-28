import ProductList from './components/ProductList';
import CartItem from './components/CartItem';
import { useState } from "react";

function App() {
  const [page, setPage] = useState("products");

  return (
    <div>
      <nav>
        <button onClick={() => setPage("products")}>Plants</button>
        <button onClick={() => setPage("cart")}>Cart</button>
      </nav>

      {page === "products" ? <ProductList /> : <CartItem />}
    </div>
  );
}

export default App;