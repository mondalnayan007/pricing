import { Menu, X } from 'lucide-react';
import React, { useState } from 'react';

const NavBar = () => {
    const [Open,setOpen] = useState(false);
    return (
        <div className='flex items-center justify-between mx-10 '>
                
             <span className='flex gap-2 ' onClick={()=>setOpen(!Open)}>
                {
                    Open ? <X className='md:hidden'></X> : <Menu className='md:hidden'></Menu> 
                }

            <ul className={` md:hidden absolute duration-1000 ${Open ? "top-8" : "-top-64"} bg-blue-300 px-5 text-lg `}>
                <li><a href="">Home</a></li>
                <li><a href="">Services</a></li>
                <li><a href="">Blog</a></li>
                <li><a href="">About</a></li>
            </ul>

                  
              <h3>My web</h3>
             </span>

            <ul className={`md:flex items-center gap-3  hidden`}>
                <li><a href="">Home</a></li>
                <li><a href="">Services</a></li>
                <li><a href="">Blog</a></li>
                <li><a href="">About</a></li>
            </ul>

            <h4>Sign in</h4>
            
        </div>
    );
};

export default NavBar;