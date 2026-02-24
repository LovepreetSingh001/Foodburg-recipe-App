import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div>

<div>
  {/* HERO SECTION */}
  <section className="hero d-flex align-items-center text-white">
    <div className="container text-center">
      <h1 className='hero-h1' style={{fontSize:"120px"}}>Taste the Best Food</h1>
      <p className="my-4">Where every bite tells a delicious story 🍔🍕</p>
      <Link to="/login" className="btn btn-warning btn-lg">login now!</Link>
    </div>
  </section>
  {/* ABOUT / LANDING CONTENT */}
  <section className="bg-light">
    <div className="container" >
      <div className="row align-items-center">
        <div className="col-md-6">
          <h2 className="fw-bold">Welcome to FoodBurg</h2>
          <p className="text-muted mt-3">
            FoodBurg is a premium hotel food brand serving freshly cooked, mouth-watering meals using the finest ingredients. Our chefs blend tradition with modern taste to deliver unforgettable food experiences.
          </p>
          <p className="text-muted">
            From burgers to continental dishes, we serve happiness on every plate.
          </p>
        </div>
        <div className="col-md-6">
          <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836" className="img-fluid rounded shadow" alt="Food" />
        </div>
      </div>
    </div>
  </section>
  {/* BEST SELLERS */}
  <section>
    <div className="container">
      <div className="text-center mb-5">
        <h2 className="fw-bold" style={{fontSize:"80px"}}>🔥 Best Sellers</h2>
        <p className="text-muted">Our most loved dishes</p>
      </div>
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card food-card shadow">
            <img src="https://images.unsplash.com/photo-1550547660-d9450f859349" className="card-img-top" alt="Burger" />
            <div className="card-body">
              <h5 className="card-title">Classic Cheese Burger</h5>
              <p className="card-text text-muted">Juicy beef patty with melted cheese and fresh veggies.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card food-card shadow">
            <img src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe" className="card-img-top" alt="Pizza" />
            <div className="card-body">
              <h5 className="card-title">Italian Pizza</h5>
              <p className="card-text text-muted">Stone-baked pizza with rich tomato sauce &amp; cheese.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card food-card shadow">
            <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38" className="card-img-top" alt="Pasta" />
            <div className="card-body">
              <h5 className="card-title">Creamy Pasta</h5>
              <p className="card-text text-muted">Perfectly cooked pasta tossed in creamy sauce.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* FOODY THOUGHT */}
  <section className="bg-gradient text-center">
    <div className="container">
      <h2 className="fw-bold mb-3" style={{fontSize:"200px"}}>🍽️ Foody Thought</h2>
      <p className="fs-5 fst-italic">
        "Good food is the foundation of genuine happiness. If you are a true foody, every meal is a celebration."
      </p>
      <p className="mt-3 fw-semibold">👉 Contact me if you are a <Link to={"/contact"}><span className="text-warning">FOODY</span></Link></p>
    </div>
  </section>
</div>


    </div>
  )
}

export default Home