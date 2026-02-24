import React from 'react'

const Cart = () => {
  return (
  <div>

{/* <!-- Cart Section --> */}
<div className="container m-5 pt-5">
  <div className="row g-4">
    {/* Cart Items */}
    <div className="col-lg-8">
      {/* Item */}
      <div className="card shadow-sm mb-3 cart-item">
        <div className="card-body">
          <div className="row align-items-center">
            <div className="col-3 col-md-2">
              <img src="https://via.placeholder.com/90" className="img-fluid rounded-circle border" />
            </div>
            <div className="col-9 col-md-4">
              <h6 className="fw-bold mb-1">Classic Cheese Burger</h6>
              <span className="badge price-badge text-white">₹199</span>
            </div>
            <div className="col-md-3 mt-3 mt-md-0">
              <div className="btn-group w-100">
                <button className="btn btn-outline-danger btn-sm">−</button>
                <button className="btn btn-light btn-sm">1</button>
                <button className="btn btn-outline-danger btn-sm">+</button>
              </div>
            </div>
            <div className="col-md-2 text-md-end mt-3 mt-md-0 fw-bold text-danger">
              ₹199
            </div>
            <div className="col-md-1 text-end">
              <i className="bi bi-x-circle text-danger fs-5" />
            </div>
          </div>
        </div>
      </div>
      {/* Item */}
      <div className="card shadow-sm mb-3 cart-item">
        <div className="card-body">
          <div className="row align-items-center">
            <div className="col-3 col-md-2">
              <img src="https://via.placeholder.com/90" className="img-fluid rounded-circle border" />
            </div>
            <div className="col-9 col-md-4">
              <h6 className="fw-bold mb-1">Veg Supreme Pizza</h6>
              <span className="badge bg-success">Best Seller</span>
            </div>
            <div className="col-md-3 mt-3 mt-md-0">
              <div className="btn-group w-100">
                <button className="btn btn-outline-success btn-sm">−</button>
                <button className="btn btn-light btn-sm">2</button>
                <button className="btn btn-outline-success btn-sm">+</button>
              </div>
            </div>
            <div className="col-md-2 text-md-end mt-3 mt-md-0 fw-bold text-success">
              ₹598
            </div>
            <div className="col-md-1 text-end">
              <i className="bi bi-x-circle text-danger fs-5" />
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* Sticky Summary */}
    <div className="col-lg-4">
      <div className="card shadow position-sticky" style={{top: 20}}>
        <div className="card-header text-white" style={{background: 'linear-gradient(45deg,#ff512f,#dd2476)'}}>
          Order Summary
        </div>
        <div className="card-body">
          <div className="d-flex justify-content-between mb-2">
            <span>Subtotal</span>
            <span>₹797</span>
          </div>
          <div className="d-flex justify-content-between mb-2">
            <span>Delivery</span>
            <span className="text-success">FREE</span>
          </div>
          <div className="d-flex justify-content-between mb-3">
            <span>GST</span>
            <span>₹30</span>
          </div>
          <hr />
          <div className="d-flex justify-content-between fw-bold fs-5 mb-3">
            <span>Total</span>
            <span className="text-danger">₹827</span>
          </div>
          <button className="btn btn-danger w-100 fw-bold">
            Checkout Securely 🔒
          </button>
          <p className="text-center text-muted mt-2 mb-0">
            Fast • Fresh • FoodBurg
          </p>
        </div>
      </div>
    </div>
  </div>
</div>




  </div>
  )
}

export default Cart