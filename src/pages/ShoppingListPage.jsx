export default function ShoppingListPage({cart, clearCart, removeFromCart}) {
  return (
        <section className="page-section">
          <div className="page-title">
            <span className="section-kicker">SHOPPING LIST</span>
            <h1>Shopping Cart 🛒</h1>
            <p>Everything you need for your next delicious meal.</p>
          </div>

          <div className="cart-container glass-card">
            {cart.length === 0 ? (
              <div className="empty-state">
                🛒
                <h2>Your cart is empty</h2>
                <p>Add ingredients from recipes or your kitchen.</p>
              </div>
            ) : (
              <>
                <div className="cart-header">
                  <strong>{cart.length} ingredients</strong>

                  <button className="danger-btn" onClick={clearCart}>
                    Clear Cart
                  </button>
                </div>

                <div className="cart-list">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <div>
                        <span className="cart-check">✓</span>
                        <strong>{item.name}</strong>
                      </div>

                      <div>
                        <span>{item.quantity}</span>
                        <button onClick={() => removeFromCart(item.id)}>
                          ×
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
  );
}
