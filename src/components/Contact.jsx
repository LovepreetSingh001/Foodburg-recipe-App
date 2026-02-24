import React from 'react'

const Contact = () => {
  window.scrollTo({top:0,behaviour:"smooth"})

  return (
  <>
  
  

<div>
  {/* HERO SECTION */}
  <section className="contact-hero d-flex align-items-center text-white text-center">
    <div className="container">
      <h1 className="fw-bold" style={{fontSize:"120px"}}>Contact FoodBurg</h1>
      <p className="fs-5">Good food is just a message away 🍽️</p>
    </div>
  </section>
  {/* QUICK CONTACT INFO */}
  <section className="bg-light">
    <div className="container">
      <div className="row g-4 text-center">
        <div className="col-md-3">
          <div className="card shadow h-100">
            <div className="card-body">
              <i className="bi bi-geo-alt-fill fs-2 text-danger" />
              <h5 className="mt-3 fw-bold">Address</h5>
              <p className="text-muted">FoodBurg Hotel, City Center, India</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card shadow h-100">
            <div className="card-body">
              <i className="bi bi-telephone-fill fs-2 text-success" />
              <h5 className="mt-3 fw-bold">Call Us</h5>
              <p className="text-muted">+91 98765 43210</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card shadow h-100">
            <div className="card-body">
              <i className="bi bi-envelope-fill fs-2 text-primary" />
              <h5 className="mt-3 fw-bold">Email</h5>
              <p className="text-muted">info@foodburg.com</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card shadow h-100">
            <div className="card-body">
              <i className="bi bi-clock-fill fs-2 text-warning" />
              <h5 className="mt-3 fw-bold">Open Hours</h5>
              <p className="text-muted">10:00 AM – 11:00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* CONTACT FORM */}
  <section>
    <div className="container">
      <div className="row align-items-center">
        <div className="col-md-12">
          <h2 className="fw-bold mb-4">Send Us a Message</h2>
          <form>
            <div className="mb-3">
              <input type="text" className="form-control" placeholder="Full Name" required />
            </div>
            <div className="mb-3">
              <input type="email" className="form-control" placeholder="Email Address" required />
            </div>
            <div className="mb-3">
              <input type="tel" className="form-control" placeholder="Mobile Number" required />
            </div>
            <div className="mb-3">
              <select className="form-select">
                <option selected>Subject</option>
                <option>Table Reservation</option>
                <option>General Inquiry</option>
                <option>Feedback</option>
              </select>
            </div>
            <div className="mb-3">
              <textarea className="form-control" rows={4} placeholder="Your Message" defaultValue={""} />
            </div>
            <button className="btn btn-warning px-4">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  </section>
  {/* RESERVATION CTA */}
  <section className="bg-gradient text-white text-center">
    <div className="container">
      <h2 className="fw-bold">Book Your Table Now</h2>
      <p className="mt-3">Planning to dine with friends or family? Reserve your table today.</p>
      <button className="btn btn-light btn-lg mt-3">Call Now</button>
    </div>
  </section>
  {/* MAP */}
  <section className="bg-light">
    <div className="container">
      <h2 className="fw-bold text-center mb-4">Find Us Here</h2>
      <div className="ratio ratio-16x9 shadow rounded">
        <iframe src="https://maps.google.com/maps?q=india&t=&z=13&ie=UTF8&iwloc=&output=embed" />
      </div>
    </div>
  </section>
</div>

  </>
  )
}

export default Contact