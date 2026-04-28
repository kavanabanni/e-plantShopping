function ProductList() {
  const plants = [
    { id: 1, name: "Aloe Vera", price: 10 },
    { id: 2, name: "Snake Plant", price: 15 },
    { id: 3, name: "Fern", price: 12 },
    { id: 4, name: "Cactus", price: 8 },
    { id: 5, name: "Palm", price: 20 },
    { id: 6, name: "Bamboo", price: 18 }
  ];

  return (
    <div>
      <h1>Plants</h1>
      {plants.map(p => (
        <div key={p.id}>
          <h3>{p.name}</h3>
          <p>${p.price}</p>
          <button>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;