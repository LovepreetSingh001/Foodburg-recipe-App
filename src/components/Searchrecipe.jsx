import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom';
import Recipelist from './Recipelist';

const Searchrecipe = () => {
  const [search, setsearch] = useState([]);
  const param = useParams();

  useEffect(() => {
fetch('https://dummyjson.com/recipes/search?q='+param.id)
.then(res => res.json())
.then(res => setsearch(res.recipes));
  },[param.id]);

  return (

 <>



{/* product card  */}
<div className="my-3 25 p-5">
<h2 className="  text-center mb-4 fw-bold card p-3 bg-dark text-white">Showing for {param.id}</h2>

 {search.length == 0? <h1><div className='alert alert-danger' role='alert'>nothing Found!<Link to={"/recipes"}> explore now</Link></div></h1> : <> </>}

<div className='row justify-content-between'>


<div className='col-lg-3 p-5 ' style={{ border:"2px solid black",paddingTop:"50px",height:"80vh", overflowX:"hidden", scrollbarWidth:"none",borderCollapse:"collapse"}}>
 
  <Recipelist />

</div>


<div className='col-lg-9 p-5' style={{ border:"1px solid black",padding:"50px",}} >
  <div className="row g-4">
  

      {search.map((item)=>(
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



 </>
  )
}

export default Searchrecipe