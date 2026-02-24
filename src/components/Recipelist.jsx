import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Recipelist = () => {
const [allrecipeslist, setallrecipeslist] = useState([]);
useEffect(() => {
    fetch('https://dummyjson.com/recipes/tags')
.then((res) => res.json())
.then((res) => setallrecipeslist(res)) ;
}, []);

  return (
   <>
   {allrecipeslist.map((tag)=>(
   <h6 className='text-center row'><Link to={"/recipelistdetail/"+tag}className='text-center bg-dark text-white rounded-1 p-1'>{tag}</Link></h6>
   ))}
   </>
  )
}

export default Recipelist