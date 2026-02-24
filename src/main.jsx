import { Profiler, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './components/Home';
import './index.css';
import Recipe from './components/Recipe';
import About from './components/About';
import Contact from './components/Contact';
import Bestseller from './components/Bestseller';
import Recipelist from './components/Recipelist';
import Recipedetail from './components/Recipedetail';
import Recipelistdetail from './components/Recipelistdetail';
import Searchrecipe from './components/Searchrecipe';
import Profile from './components/Profile';
import Cart from './components/Cart';
import Login from './components/Login';



createRoot(document.getElementById('root')).render(
  <StrictMode>
  <BrowserRouter>
  <Routes>
    <Route path='/' element={<Layout />}>
    <Route index element={<Home />}/>
    <Route path='/recipes' element={<Recipe />}/>
    <Route path='/about' element={<About />}/>
    <Route path='/contact' element={<Contact />}/>
    <Route path='/bestseller' element={<Bestseller />}/> 
    <Route path='/recipelist' element={<Recipelist />}/>
    <Route path='/recipedetail/:id' element={<Recipedetail />}/>
    <Route path='/recipelistdetail/:id' element={<Recipelistdetail />}/>
    <Route path='/search/:id' element={<Searchrecipe />}/>
    <Route path='/profile'element={<Profile />}/>
    <Route path='/cart'element={<Cart />}/>
    <Route path='/login'element={<Login />}/>



  </Route>
  </Routes>
 </BrowserRouter>
   
  </StrictMode>,
)
