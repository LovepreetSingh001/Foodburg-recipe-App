import React, { useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'

const Layout = () => {
  const [searchbar, setsearchbar] = useState("");
  const navigate = useNavigate()


  const handleSubmit = (e) => {
     e.preventDefault();
     navigate("/search/"+searchbar)
  }

  
  return (
  <div>

{/* NAVBAR */}
<nav className="navbar navbar-expand-lg  fixed-top shadow">
  <div className="container">
    <a className="navbar-brand fw-bold text-white hov-big" href="/">FoodBurg</a>

    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
      <span className="navbar-toggler-icon" />
    </button>

    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav ms-auto align-items-lg-center">
        <li className="nav-item hov-big" ><Link className=" text-white nav-link" to="/">Home</Link></li>
        <li className="nav-item hov-big" ><Link className=" text-white nav-link" to="/recipes">Recipes</Link></li>
        <li className="nav-item hov-big" ><Link className=" text-white nav-link" to="/bestseller">Best Seller</Link></li>
        <li className="nav-item hov-big" ><Link className=" text-white nav-link" to="/about">About</Link></li>
        <li className="nav-item hov-big" ><Link className=" text-white nav-link" to="/contact">Contact</Link></li>
       
        <li className="nav-item mx-2">
          <form onSubmit={handleSubmit}>
          <input onChange={(e)=>setsearchbar(e.target.value)} type="search" className="form-control form-control-sm" placeholder="Search food "  />
          </form>
          </li>


        <li className="nav-item mx-2 hov-big">
         <Link to="/cart"> <i className="bi bi-cart fs-5" /></Link> 
        </li>

        <li className="nav-item mx-2 hov-big">
         <Link to="/profile"> <i className="bi bi-person-circle fs-5" /></Link>
        </li>

      </ul>
    </div>
  </div>
</nav>

<Outlet />

{/* BIG FOOTER */}
<footer className="bg-dark pt-5">
  <div className="container">
    <div className="row">
      <div className="col-md-4 mb-4">
        <h4 className="fw-bold text-white">FoodBurg</h4>
        <p className=" text-white">
          A premium hotel food brand delivering unforgettable taste, quality, and service.
        </p>
      </div>
      <div className="col-md-4 mb-4">
        <h5 className="fw-bold text-white">Quick Links</h5>
        <ul className="list-unstyled">
          <li><a href="/" className="       text-white text-decoration-none">Home</a></li>
          <li><a href="/recipes" className="text-white text-decoration-none">Recipes</a></li>
          <li><a href="/" className=       "text-white text-decoration-none">Best Seller</a></li>
          <li><a href="/about" className=  "text-white text-decoration-none">About</a></li>
          <li><a href="/contact" className="text-white text-decoration-none">Contact</a></li>
        </ul>
      </div>
      <div className="col-md-4 mb-4">
        <h5 className="fw-bold text-white">Contact</h5>
        <p className="text-white mb-1">📍 Hotel FoodBurg, India</p>
        <p className="text-white mb-1">📞 +91 98765 43210</p>
        <p className="text-white">✉️ info@foodburg.com</p>
        <div className="mt-3">
          <i className="bi text-white bi-facebook fs-4 me-3" />
          <i className="bi text-white bi-instagram fs-4 me-3" />
          <i className="bi text-white bi-twitter fs-4" />
        </div>
      </div>
    </div>
    <hr className="border-secondary" />
    <div className="text-center pb-3">
      <p className="mb-0 text-white">© 2025 FoodBurg Hotel. Crafted with ❤️ for food lovers.</p>
    </div>
  </div>
</footer>

            </div>
  )
}

export default Layout