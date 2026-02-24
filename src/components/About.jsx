import React from 'react'

const About = () => {

  window.scrollTo({top:0,behaviour:"smooth"})

  return (
    <>
  
<div>
  {/* HERO */}
  <section className="hero-about d-flex align-items-center text-white text-center">
    <div className="container">
      <h1 className="fw-bold" style={{fontSize:"120px"}}>About FoodBurg</h1>
      <p className="fs-5">Serving taste, trust &amp; tradition for generations 🍴</p>
    </div>
  </section>
  {/* HISTORY & LEGACY */}
  <section className="bg-light">
    <div className="container">
      <div className="row align-items-center">
        <div className="col-md-6">
          <h2 className="fw-bold">Our History &amp; Legacy</h2>
          <p className="text-muted mt-3">
            FoodBurg started its journey many years ago with one simple goal – to serve
            honest, tasty, and high-quality food. What began as a small hotel restaurant
            has today become one of the city’s most loved food destinations.
          </p>
          <p className="text-muted">
            With many years of trust, consistency, and passion for food, FoodBurg has built
            a strong legacy where families and friends come together to enjoy great taste.
          </p>
        </div>
        <div className="col-md-6">
          <img src="https://images.unsplash.com/photo-1528605248644-14dd04022da1" className="img-fluid rounded shadow" alt="Restaurant" />
        </div>
      </div>
    </div>
  </section>
  {/* TOP 5 DISHES */}
  <section>
    <div className="container">
      <div className="text-center mb-5">
        <h2 className="fw-bold">🌟 Our Top 5 Signature Dishes</h2>
        <p className="text-muted">Most loved by our customers</p>
      </div>
      <div className="row g-4">
        <div className="col-md-4"><div className="card shadow text-center p-3">🍔 Classic Cheese Burger</div></div>
        <div className="col-md-4"><div className="card shadow text-center p-3">🍕 Italian Stone-Baked Pizza</div></div>
        <div className="col-md-4"><div className="card shadow text-center p-3">🍝 Creamy White Sauce Pasta</div></div>
        <div className="col-md-6"><div className="card shadow text-center p-3">🍗 Spicy Grilled Chicken</div></div>
        <div className="col-md-6"><div className="card shadow text-center p-3">🍫 Chocolate Lava Dessert</div></div>
      </div>
    </div>
  </section>
  {/* CITY BEST RESTAURANT */}
  <section className="bg-light">
    <div className="container">
      <div className="row align-items-center">
        <div className="col-md-6">
          <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de" className="img-fluid rounded shadow" alt="Award" />
        </div>
        <div className="col-md-6">
          <h2 className="fw-bold">🏆 City’s Best Restaurant</h2>
          <p className="text-muted mt-3">
            FoodBurg proudly ranks among the <strong>top restaurants in the city</strong>.
            Our consistent quality, rich taste, hygiene standards, and welcoming ambience
            have earned us the love and trust of thousands of happy customers.
          </p>
        </div>
      </div>
    </div>
  </section>
  {/* OFFERS */}
  <section className="bg-gradient text-white">
    <div className="container">
      <div className="row align-items-center">
        <div className="col-md-6">
          <h2 className="fw-bold">🎉 Special Offers</h2>
          <ul className="list-unstyled mt-4 fs-5">
            <li>✔ Weekend Combo Meals at Special Prices</li>
            <li>✔ Festive Season Discounts &amp; Deals</li>
            <li>✔ Family Dining Offers &amp; Group Discounts</li>
            <li>✔ Limited-Time Chef’s Special Menu</li>
          </ul>
        </div>
        <div className="col-md-6 text-center">
          <img src="https://images.unsplash.com/photo-1551218808-94e220e084d2" className="img-fluid rounded shadow" alt="Special Offers Food" />
        </div>
      </div>
    </div>
  </section>
  {/* AMBIENCE */}
  <section className="bg-light">
    <div className="container">
      <div className="row align-items-center">
        <div className="col-md-6">
          <img src="https://images.unsplash.com/photo-1552566626-52f8b828add9" className="img-fluid rounded shadow" alt="Ambience" />
        </div>
        <div className="col-md-6">
          <h2 className="fw-bold">Beautiful Ambience</h2>
          <p className="text-muted mt-3">
            FoodBurg offers a warm and stylish ambience where you can sit back, relax,
            and enjoy your favorite meals. It’s the perfect place to spend quality time
            with your friends and family while enjoying delicious food.
          </p>
        </div>
      </div>
    </div>
  </section>
</div>

    
    </>
  )
}

export default About