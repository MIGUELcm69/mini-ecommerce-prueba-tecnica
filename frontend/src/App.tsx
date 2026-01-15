import { useEffect, useState } from 'react';
import axios from 'axios';
import { useCartStore } from './cartStore';

function App() {
  const [products, setProducts] = useState([]);
  const { cart, addToCart, removeFromCart, updateQuantity, clearCart } = useCartStore() as any;

  
  useEffect(() => {
    axios.get('http://127.0.0.1:3323/products').then(res => setProducts(res.data));
  }, []);

 
  const handleSave = async () => {
    try {
      await axios.post('http://127.0.0.1:3323/cart', { products: cart });
      alert("¡Carrito guardado correctamente!");
      clearCart(); 
    } catch (error) {
      alert("Error al conectar con el servidor");
    }
  };

  const total = cart.reduce((acc: number, item: any) => acc + (item.price * item.quantity), 0);

  return (
    <div style={{ padding: '20px', display: 'flex', gap: '40px' }}>
      <section style={{ flex: 1 }}>
        <h2>Productos</h2>
        {products.map((p: any) => (
          <div key={p.id} style={{ border: '1px solid #ddd', padding: '10px', marginBottom: '10px' }}>
            {p.name} - ${p.price} 
            <button onClick={() => addToCart(p)}>Agregar</button>
          </div>
        ))}
      </section>

      <section style={{ flex: '0 0 350px', padding: '20px' }}>
        <h2>Carrito</h2>
        {cart.map((item: any) => (
          <div key={item.id}>
            {item.name} - ${item.price}
            <input type="number" style={{ width: '40px' }} value={item.quantity} 
                   onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))} />
            <button onClick={() => removeFromCart(item.id)}>X</button>
          </div>
        ))}
        <h3>Total: ${total.toFixed(2)}</h3>
        <button onClick={handleSave} disabled={cart.length === 0}>GUARDAR CARRITO</button>
      </section>
    </div>
  );
}
export default App;