import React from 'react'
import Navbar from "./Navbar";

function Cart() {
  return (
    <>
     <Navbar />
    
    <div  className='flex items-center justify-center '>
      <div>
        <div className='border-2 w-96   border-slate-900 mt-48'>
          <div className='p-4 text-center font-bold text-3xl text-slate-100 bg-slate-600 py-12'>Great Quality <br />
          Lowest Prices</div>
          <div className='p-6 py-10 text-center text-xl text-slate-900 font-bold'>Sign Up to View Your Cart Items</div> <hr className='my-4'/>
          <div className='ml-4 text-slate-500'>Country</div>
          <div className='ml-4  border-2  border-slate-300 px-1'>In +91 <input type="text" placeholder='Phone Number' className='pl-8 ml-2' /></div>
         <div className='text-center'><button className='p-4 text-center font-bold text-2xl text-slate-100 bg-slate-600 my-12 rounded-full '>Continue</button></div> 
        </div>
    </div>
    </div>
    </>
  )
}

export default Cart
