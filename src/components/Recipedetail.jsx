import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

const Recipedetail = () => {

  const [singlerecipedetail, setsinglerecipedetail] = useState({});
  const param = useParams();

 useEffect(() => {
  fetch('https://dummyjson.com/recipes/'+param.id)
.then((res) => res.json())
.then((res) => (setsinglerecipedetail(res)));
 }, []);

  return (

<div>
 <div className="container py-5 my-5 ">
  <div className="card recipe-card shadow-lg">
    <div className="row">
      {/* Image */}
      <div className="col-md-6 overflow-hidden">
        <img src={singlerecipedetail.image} className="img-fluid recipe-img" alt="Chicken Burger" />
      </div>
      {/* Content */}
      <div className="col-md-6 ps-4">
        <div className="card-body p-4">
          <h2 className="fw-bold mt-2">{singlerecipedetail.name}</h2>
          <span className="meal-badge mb-3 d-inline-block">{singlerecipedetail.mealType?.[0] }</span>

          {/* Rating */}
          <div className="rating mb-3 ">
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-fill" />
            <i className="bi bi-star-half" />
            <span className="text-muted ms-2">{singlerecipedetail.rating}</span>
          </div>


          {/* Ingredients */}
          <h5 className="fw-bold">Ingredients:</h5>
          <ul className="mb-3">
            {singlerecipedetail.ingredients?.map((k)=>(

            <li>{k}</li>
            ))}
           
          </ul>

          {/* Instructions */}
          <h5 className="fw-bold mt">Instructions:</h5>
          <ol>
            {singlerecipedetail.instructions?.map((k)=>(
              <li>{k}</li>

            ))}
           
          </ol>


          {/* <button className="order-btn mt-3">
            <i className="bi bi-bag-check" /> Order Now
          </button> */}
        </div>
      </div>
    </div>
  </div>
</div>

    </div>
  )
}

export default Recipedetail