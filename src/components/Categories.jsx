import React from 'react'
import {Link, useLocation, useNavigate} from 'react-router'
import { shoppingCategories } from '../utils/categoryIcons';

const Categories = () => {
  const location = useLocation();

  return (
    <div className='md:my-2 flex items-center justify-evenly gap-6 p-4 overflow-auto bg-white'>
        { 
            shoppingCategories.map((i,index) => (
                 <Link key={index} to={`/category/${i.name.toLowerCase()}`}
                className={`min-w-18 flex flex-col shrink-0 items-center justify-center cursor-pointer
                hover:bg-gray-100 rounded-xl px-4 py-2 
                ${location.pathname === `/category/${i.name.toLowerCase()}` ? 'bg-blue-100' : ''}`}>
                    {i.icon}
                    <h1 className='text-[14px] sm:font-semibold capitalize sm:text-[16px]'>{i.name}</h1>
                </Link>
            ))
        }
    </div>
  )
}

export default Categories