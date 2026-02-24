import React from 'react'

const Bestseller = () => {
  window.scrollTo({top:0,behaviour:"smooth"})

  return (
<>

  {/* hero-section */}
  <section className="best-hero d-flex align-items-center text-white text-center" style={{height:"100vh"}}>
    <div className="container">
      <h1 className="fw-bold" style={{fontSize:"120px"}}>FoodBurg BestSeller </h1>
      <p className="fs-5">own the cafe with attractive approach!🍽️</p>
    </div>
  </section>


<div className="container py-5">
  <h1 className="text-center fw-bold mb-1">🔥 Best Selling Food Items</h1>


  {/* ================== CATEGORY TEMPLATE ================== */}
  {/* 1. BEST IN TASTE */}
  <section className="mb-5">
    <h3 className="fw-bold mb-4 text-primary">
      😋 Best in Taste
    </h3>
    <div className="row row-cols-1 row-cols-md-3 g-4">
      {/* Card */}
      <div className="col">
        <div className="card h-100 shadow-sm border-0">
          <img src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092" className="card-img-top " alt />
          <div className="card-body">
            <h5 className="card-title fw-bold">Chicken Burger</h5>
            <p className="card-text text-muted">Juicy patty, rich sauces &amp; perfect seasoning.</p>
            <span className="badge bg-success">⭐ 4.8</span>
          </div>
        </div>
      </div>
      <div className="col">
        <div className="card h-100 shadow-sm border-0">
          <img src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe" className="card-img-top" />
          <div className="card-body">
            <h5 className="fw-bold">Cheese Pizza</h5>
            <p className="text-muted">Loaded cheese with classic Italian flavor.</p>
            <span className="badge bg-success">⭐ 4.7</span>
          </div>
        </div>
      </div>
      <div className="col">
        <div className="card h-100 shadow-sm border-0">
          <img src="https://images.unsplash.com/photo-1550547660-d9450f859349" className="card-img-top" />
          <div className="card-body">
            <h5 className="fw-bold">Butter Chicken</h5>
            <p className="text-muted">Creamy gravy &amp; authentic spices.</p>
            <span className="badge bg-success">⭐ 4.9</span>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* 2. AFFORDABLE PRICE */}
  <section className="mb-5">
    <h3 className="fw-bold mb-4 text-success">
      💰 Affordable Price
    </h3>
    <div className="row row-cols-1 row-cols-md-3 g-4">
      <div className="col">
        <div className="card h-100 border-success">
          <div className="card-body">
            <h5 className="fw-bold">Veg Sandwich</h5>
            <p className="text-muted">Quick, tasty &amp; budget friendly.</p>
            <span className="badge bg-success">₹99</span>
          </div>
        </div>
      </div>
      <div className="col">
        <div className="card h-100 border-success">
          <div className="card-body">
            <h5 className="fw-bold">French Fries</h5>
            <p className="text-muted">Crispy &amp; pocket-friendly snack.</p>
            <span className="badge bg-success">₹79</span>
          </div>
        </div>
      </div>
      <div className="col">
        <div className="card h-100 border-success">
          <div className="card-body">
            <h5 className="fw-bold">Veg Momos</h5>
            <p className="text-muted">Steamed delight at low price.</p>
            <span className="badge bg-success">₹89</span>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* 3. BEST INGREDIENTS */}
  <section className="mb-5">
    <h3 className="fw-bold mb-4 text-warning">
      🥗 Best Ingredients Used
    </h3>
    <div className="row row-cols-1 row-cols-md-3 g-4">
      <div className="col">
        <div className="card h-100 shadow">
          <div className="card-body">
            <h5 className="fw-bold">Organic Salad Bowl</h5>
            <p className="text-muted">Fresh farm vegetables &amp; olive oil.</p>
            <span className="badge bg-warning text-dark">Organic</span>
          </div>
        </div>
      </div>
      <div className="col">
        <div className="card h-100 shadow">
          <div className="card-body">
            <h5 className="fw-bold">Grilled Salmon</h5>
            <p className="text-muted">Premium seafood &amp; herbs.</p>
            <span className="badge bg-warning text-dark">Premium</span>
          </div>
        </div>
      </div>
      <div className="col">
        <div className="card h-100 shadow">
          <div className="card-body">
            <h5 className="fw-bold">Cold Pressed Juice</h5>
            <p className="text-muted">100% natural fruits.</p>
            <span className="badge bg-warning text-dark">Natural</span>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* 4. BEST OFFERS */}
  <section className="mb-5">
    <h3 className="fw-bold mb-4 text-danger">
      🔥 Best Offers
    </h3>
    <div className="row row-cols-1 row-cols-md-3 g-4">
      <div className="col">
        <div className="card h-100 border-danger">
          <div className="card-body">
            <h5 className="fw-bold">Burger Combo</h5>
            <p className="text-muted">Burger + Fries + Drink</p>
            <span className="badge bg-danger">30% OFF</span>
          </div>
        </div>
      </div>
      <div className="col">
        <div className="card h-100 border-danger">
          <div className="card-body">
            <h5 className="fw-bold">Family Pizza Pack</h5>
            <p className="text-muted">2 Large Pizzas + Garlic Bread</p>
            <span className="badge bg-danger">Save ₹250</span>
          </div>
        </div>
      </div>
      <div className="col">
        <div className="card h-100 border-danger">
          <div className="card-body">
            <h5 className="fw-bold">Weekend Deal</h5>
            <p className="text-muted">Flat discount on all orders</p>
            <span className="badge bg-danger">Flat 20%</span>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* 5. HEALTHY */}
  <section>
    <h3 className="fw-bold mb-4 text-info">
      ❤️ Healthy &amp; Calorie Controlled
    </h3>
    <div className="row row-cols-1 row-cols-md-3 g-4">
      <div className="col">
        <div className="card h-100 border-info">
          <div className="card-body">
            <h5 className="fw-bold">Grilled Chicken Bowl</h5>
            <p className="text-muted">High protein, low fat.</p>
            <span className="badge bg-info">350 kcal</span>
          </div>
        </div>
      </div>
      <div className="col">
        <div className="card h-100 border-info">
          <div className="card-body">
            <h5 className="fw-bold">Oats Breakfast</h5>
            <p className="text-muted">Perfect for morning energy.</p>
            <span className="badge bg-info">280 kcal</span>
          </div>
        </div>
      </div>
      <div className="col">
        <div className="card h-100 border-info">
          <div className="card-body">
            <h5 className="fw-bold">Fruit Yogurt Bowl</h5>
            <p className="text-muted">Light &amp; nutritious.</p>
            <span className="badge bg-info">220 kcal</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</div>


</>
  )
}

export default Bestseller