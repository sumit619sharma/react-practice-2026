import React from 'react'
import { Link } from 'react-router-dom'
const Home = () => {
  return (
    <div>
        <h1>Welcome to The Cart Management System</h1>
        <button><Link to="/products">Check Products</Link></button>
    </div>
  )
}

export default Home