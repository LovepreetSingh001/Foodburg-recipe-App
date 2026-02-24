import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import Recipelist from './Recipelist';

const Recipe = () => {

const [allrecipes, setallrecipes] = useState([]);

useEffect(() => {
  fetch('https://dummyjson.com/recipes')
.then((res) => res.json())
.then((res) => setallrecipes(res.recipes));
}, []);
// console.log(allrecipes)

window.scrollTo({top:0,behaviour:"smooth"})
  return (
    <div>
      
  {/* hero-section */}
  <section className="recipe-hero d-flex align-items-center text-white text-center mb-4" style={{height:"100vh"}}>
    <div className="container">
      <h1 className="fw-bold" style={{fontSize:"120px"}}>Our Special Recipes</h1>
      <p className="fs-5">Crafted with passion, served with love 🍽️</p>
    </div>
  </section>


{/* product card  */}
<div className="my-3 25 p-5">
          <h2 className=" row col-lg-11 d-flex justify-content-center text-center mb-4 fw-bold card p-3 bg-dark text-white">Featured Products</h2>

<div className='row gap-4 justify-content-center'>


<div className='col-lg-2 ' style={{ border:"2px solid black",paddingTop:"50px",height:"80vh", overflowX:"hidden", scrollbarWidth:"none",borderCollapse:"collapse"}}>
 
  <Recipelist />

</div>


<div className='col-lg-9' style={{ border:"1px solid black",padding:"50px",}} >
  <div className="row g-4">
  

      {allrecipes.map((item)=>(
        <div className='col-md-4 col g-4'>

          <Link to={"/recipedetail/"+item.id}>
        <div className="card simple-food-card shadow text-center">
        <img src={item.image} className="card-img-top" alt="Burger" />
        <div className="card-body">
          <h5 className="card-title fw-bold">{item.name}</h5>
          <p className="card-text text-muted">
           calories Per Serving: {item.caloriesPerServing}
          </p>
          <div className="d-flex justify-content-between align-items-center">
            <span className="fw-bold fs-5">servings : {item.servings}</span>
            
            
             <Link to={"/recipedetail/"+item.id}>
            <button className="btn btn-warning btn-sm">view detail</button>
            </Link>

            
          </div>
        </div>
      </div>
      </Link>
      </div>
  ))}
    </div>
  </div>
</div>
</div>


    </div>
  )
}

export default Recipe