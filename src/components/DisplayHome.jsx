import React from 'react'
import Categories from './Categories'
import ProductList from './ProductList'
import Footer from './Footer'

const DisplayHome = () => {
  return (
    <div>
        <div className='md:mx-3'>
          <Categories />
          <ProductList />
        </div>
        <Footer />
    </div>
  )
}

export default DisplayHome