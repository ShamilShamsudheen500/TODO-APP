import React from 'react'
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={{ minHeight: '100vh', width: '100%' }} className='d-flex justify-content-center align-items-center'>
      <button style={{ padding: '10px', borderRadius: '10px', color: 'black', fontWeight: '700',backgroundColor: "#FFAA33",fontSize:'100px'}}  className='btn'><Link to = {'/login'}>GET STARTED</Link></button>
    </div>
  )
}

export default Home