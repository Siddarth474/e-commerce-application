import React, { useContext, useState } from 'react'
import { IoIosSearch } from "react-icons/io";
import { IoCartOutline } from "react-icons/io5";
import { FaShoppingBag } from "react-icons/fa";
import {Link, useNavigate} from 'react-router'
import { CategoryContext } from '../context/Context';

const Navbar = () => {
    const navigate = useNavigate();
    const {cartProducts, allProducts} = useContext(CategoryContext);
    const [searchTerm, setSearchTerm] = useState('');

    const handleSearch = () => {
        if(searchTerm === '') return;
        
        const filteredResult = allProducts.filter(product => {
            return product.title.toLowerCase().includes(searchTerm.toLowerCase());
        });

        if(!filteredResult.length) return;
        return navigate(`/product/${filteredResult[0].id}` , {state: {item : filteredResult[0]}});
    }
    

  return (
    <nav className='w-full fixed flex justify-center bg-white/70 backdrop-blur-md top-0 '>
         <div className='mx-3 sm:mx-10 w-full flex items-center text-black p-3 justify-between gap-2 sm:gap-4'>
            <Link to="/" className='flex items-center gap-1 cursor-pointer ml-3 font-bold text-lg md:text-xl text-blue-600'>
            <FaShoppingBag className='inline-block mr-1 w-5 h-5 shrink-0' />
                Shopping Web
            </Link>
        <div className='hidden md:flex items-center gap-3 py-2 px-3 bg-blue-100 max-w-[600px]  w-full rounded-md '>
            <IoIosSearch className='w-7 h-7 text-gray-500' />
            <input type='text' value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => {
                if (e.key === 'Enter') handleSearch();
            }}
            placeholder='Search for Products, Brands & More' 
            className='text-[18px] w-full outline-0' />
        </div>
        
        <div onClick={() => navigate('/cart')} className='flex items-center gap-2 cursor-pointer '>
            <IoCartOutline className='w-6 h-6 sm:w-7 sm:h-7' />
            <p className='hidden lg:block text-[18px]'>Cart</p>
            <sup className='text-white text-center h-5 w-5 bg-red-500 
            font-semibold text-sm rounded-full'>{cartProducts.length}</sup>
        </div>
         </div>
        
    </nav>
  )
}

export default Navbar