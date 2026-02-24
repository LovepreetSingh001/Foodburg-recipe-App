import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Profile = () => {

const [user, setuser] = useState({});
const navigate = useNavigate();
let userid = localStorage.getItem("userid")


useEffect(() => {
  if(userid){
    fetch('https://dummyjson.com/users/'+userid)
    .then(res => res.json())
    .then((res) => setuser(res));
  }
  else{
    navigate("/login")
  }
}, []);


const Logout = () => {
  localStorage.removeItem("userid")
  navigate("/")
}

  return (
  <>  
<div className="container-fluid p-5 mt-5">
  <div className="row gap-5 ">
    {/* LEFT VERTICAL PILLS */}
    <div className="col-lg-3 mb-4">
      <div className="card shadow-sm h-100">
        <div className="card-body text-center">
          <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" className="rounded-circle mb-3" width={100} height={100} />
          <h5 className="fw-bold">welcome back {user.firstName}</h5>
          <p className="text-muted mb-4">FoodBurg Member</p>
          <div className="nav flex-column nav-pills gap-2" role="tablist">
            <button className="nav-link active fs-5" data-bs-toggle="pill" data-bs-target="#dashboard">
              <i className="bi bi-speedometer2 me-2" /> Dashboard
            </button>
            <button className="nav-link fs-5" data-bs-toggle="pill" data-bs-target="#profile">
              <i className="bi bi-person me-2" /> Profile
            </button>
            <button className="nav-link fs-5" data-bs-toggle="pill" data-bs-target="#orders">
              <i className="bi bi-bag-check me-2" /> Orders
            </button>
            <button className="nav-link fs-5" data-bs-toggle="pill" data-bs-target="#favorites">
              <i className="bi bi-heart me-2" /> Favorites
            </button>
            <button className="nav-link fs-5" data-bs-toggle="pill" data-bs-target="#address">
              <i className="bi bi-geo-alt me-2" /> Addresses
            </button>
            <button onClick={Logout} className="nav-link text-danger fs-5">
              <i className="bi bi-box-arrow-right me-2" /> Logout
            </button>
          </div>
        </div>
      </div>
    </div>
    {/* RIGHT CONTENT */}
    <div className="col-lg-8">
      <div className="tab-content">
        {/* DASHBOARD */}
        <div className="tab-pane fade show active" id="dashboard">
          <h3 className="fw-bold mb-4">Dashboard Overview</h3>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card shadow text-center">
                <div className="card-body py-4">
                  <i className="bi bi-bag-check fs-1 text-success" />
                  <h3 className="fw-bold mt-3">25</h3>
                  <p className="text-muted">Total Orders</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow text-center">
                <div className="card-body py-4">
                  <i className="bi bi-heart fs-1 text-danger" />
                  <h3 className="fw-bold mt-3">12</h3>
                  <p className="text-muted">Favorites</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow text-center">
                <div className="card-body py-4">
                  <i className="bi bi-wallet2 fs-1 text-primary" />
                  <h3 className="fw-bold mt-3">₹4,500</h3>
                  <p className="text-muted">Total Spent</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* PROFILE */}
        <div className="tab-pane fade" id="profile">
          <h3 className="fw-bold mb-4">My Profile</h3>
          <div className="card shadow">
            <div className="card-body fs-5">
              <p><strong>Name:</strong> Lovepreet Singh</p>
              <p><strong>Email:</strong> lovepreet@gmail.com</p>
              <p><strong>Phone:</strong> +91 98765 43210</p>
              <button className="btn btn-primary btn-lg">Edit Profile</button>
            </div>
          </div>
        </div>
        {/* ORDERS */}
        <div className="tab-pane fade" id="orders">
          <h3 className="fw-bold mb-4">My Orders</h3>
          <div className="card shadow">
            <div className="table-responsive">
              <table className="table table-striped fs-5 mb-0">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Item</th>
                    <th>Status</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>#FB1023</td>
                    <td>Chicken Burger</td>
                    <td><span className="badge bg-success">Delivered</span></td>
                    <td>₹249</td>
                  </tr>
                  <tr>
                    <td>#FB1024</td>
                    <td>Cheese Pizza</td>
                    <td><span className="badge bg-warning text-dark">On the Way</span></td>
                    <td>₹399</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        {/* FAVORITES */}
        <div className="tab-pane fade" id="favorites">
          <h3 className="fw-bold mb-4">Favorite Foods</h3>
          <div className="card shadow">
            <div className="card-body">
              <span className="badge bg-secondary fs-6 me-2 mb-2">Chicken Burger</span>
              <span className="badge bg-secondary fs-6 me-2 mb-2">Cheese Pizza</span>
              <span className="badge bg-secondary fs-6 me-2 mb-2">Healthy Salad</span>
            </div>
          </div>
        </div>
        {/* ADDRESS */}
        <div className="tab-pane fade" id="address">
          <h3 className="fw-bold mb-4">Saved Addresses</h3>
          <div className="card shadow">
            <div className="card-body fs-5">
              <p><strong>Home:</strong> Chandigarh, India</p>
              <p><strong>Office:</strong> Mohali, India</p>
              <button className="btn btn-outline-primary btn-lg">
                Add New Address
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>


  </>
  )
}

export default Profile