import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { useAuth } from '../context/AuthProvider';

function Navbar() {
    const [authUser, setAuthUser] = useAuth()
    const [sticky, setSticky] = useState(false)
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setSticky(true)
            } else {
                setSticky(false)
            }
        }
        window.addEventListener('scroll', handleScroll)
        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    return (
        <>
            <div className={`navbar  bg-base-100 shadow-sm fixed z-50 top-0 left-0 right-0 bg-slate-900 text-white w-full  ${sticky ? "sticky.Navbar shadow-md bg-base-200 dutation-300 transition-all ease-in-out" : ""
                }`}>
                <div className="navbar-start">
                    <div className="dropdown text-black">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="p-2 mt-3 shadow menu menu-sm dropdown-content bg-base-100 rounded-box z-1 w-52">
                            <li><a href="/">Home</a></li>
                            <li><a href="/Library">Library</a></li>
                            <li className='bg-white'>
                                <div className="dropdown">
                                    <div tabIndex={0} role="button" className="btn m-1">Select topics</div>
                                    <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                                        <li><a href="/Business">Buisiness</a></li>
                                        <li><a href="/History">History</a></li>
                                        <li><a href="/Psycology">Psycology</a></li>
                                        <li><a href="/Mystery">Mystery</a></li>
                                        <li><a href="/Horror">Horror</a></li>
                                        <li><a href="/Life">Life</a></li>
                                        <li><a href="/Success">Success</a></li>
                                        <li><a href="/Fantasy">Funtasy</a></li>
                                        <li><a href="/Cartoon">Cartoon</a></li>
                                        <li><a href="/Adult">Young-Adult</a></li>
                                        <li><a href="/Tech">Technologies</a></li>
                                        <li><a href="/Culture">Culture</a></li>
                                    </ul>
                                </div>
                            </li>
                            <li><a href="/About">About Us</a></li>
                            <li><a href="/Contact">Contact</a></li>
                             <li><a href="/Profile">Profile</a></li>
                        </ul>
                    </div>
                    <a href='/' className="text-xl btn btn-ghost">Books_Point</a>
                </div>
                <div className="hidden navbar-center lg:flex">
                    <ul className="px-6  menu menu-horizontal ">
                        <li><a href="/">Home</a></li>
                        <li><a href="/Library">Library</a></li>
                        <div className="dropdown dropdown-start">
                            <div tabIndex={0} className="m-1 ">Select Topics</div>
                            <ul tabIndex={0} className="text-white rounded-md dropdown-content menu bg-slate-900 ">
                                <li><a href="/Business">Buisiness</a></li>
                                <li><a href="/History">History</a></li>
                                <li><a href="/Psycology">Psycology</a></li>
                                <li><a href="/Mystery">Mystery</a></li>
                                <li><a href="/Horror">Horror</a></li>
                                <li><a href="/Life">Life</a></li>
                                <li><a href="/Success">Success</a></li>
                                <li><a href="/Fantasy">Funtasy</a></li>
                                <li><a href="/Cartoon">Cartoon</a></li>
                                <li><a href="/Adult">Young-Adult</a></li>
                                <li><a href="/Tech">Technologies</a></li>
                                <li><a href="/Culture">Culture</a></li>
                            </ul>
                        </div>
                        <li><a href="/About">About Us</a></li>
                        <li><a href="/Contact">Contact</a></li>
                        <li><a href="/Profile">Profile</a></li>
                    </ul>
                </div>


            </div>
        </>
    )
}

export default Navbar
