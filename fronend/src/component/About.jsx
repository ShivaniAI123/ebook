import React from 'react'
import Navbar from "./Navbar";
import Footer from "./Footer";

function About() {
    return (
        <>
            <Navbar />
            <section className="relative px-6 py-8 mt-10 overflow-hidden bg-slate-400 isolate sm:py-16 lg:px-8">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,var(--color-indigo-100),white)] opacity-20" />
                <div className="absolute inset-y-0 right-1/2 -z-10 mr-16 w-[200%] origin-bottom-left skew-x-[-30deg] bg-white ring-1 shadow-xl shadow-indigo-600/10 ring-indigo-50 sm:mr-28 lg:mr-0 xl:mr-16 xl:origin-center" />
                <div className="max-w-2xl mx-auto lg:max-w-4xl">
                    <figcaption className="mt-10 text-center">
                        <img
                            alt=""
                            src="https://i.pinimg.com/550x/8d/52/c5/8d52c5c35382908832ffedb21c1e63b0.jpg"
                            className="mx-auto border-2 border-solid rounded-full border-slate-900 size-20"
                        />
                        <a href='/' className="text-2xl btn btn-ghost">Books_Point</a>
                        <p className='mt-4 font-bold text-[40px]'>All About Us</p>
                    </figcaption>


                    <figure className="mt-4 text-center">
                        <blockquote className="mb-4 font-normal text-center text-gray-900 text-xl/8 sm:text-2xl/9">
                            <p>
                                One web page for every book ever published. It's a lofty but achievable goal. Books_Point is an open project: the software is open, the data are open, the documentation is open, and we welcome your contribution. Whether you fix a typo, add a book, or write a widget--it's all welcome.
                            </p>

                        </blockquote>

                        <a href='/Contact'><button className="px-4 py-2 mr-4 border-2 text-slate-100 bg-slate-900 border-slate-600 rounded-3xl">Contact</button></a>
                        <button className="px-4 py-2 mr-4 border-2 text-slate-100 bg-slate-900 border-slate-600 rounded-3xl">Learn More</button>


                    </figure>

                </div>
            </section>

            <section >
                <div className='mt-10 font-bold text-center text-[40px]'>
                    How to Get Easy
                </div>
                <div className='flex justify-around'>
                    <div className='w-2/5 p-4 mt-8 text-start bg-slate-300 '>
                        <div className='p-3 pt-6 my-1 text-3xl text-center rounded-full text-slate-100 bg-slate-900 size-20'>
                            01
                        </div>
                        <div className='font-semibold'>Easy Signup/Login</div>
                        <div className='my-1 text-justify'>Allow customers to sign up with minimal friction—either through email, social media logins (Google, Facebook), or a guest checkout option for first-time buyers.</div>
                    </div>
                    <div className='w-2/5 p-4 mt-8 text-start bg-slate-300 '>
                        <div className='p-3 pt-6 my-1 text-3xl text-center rounded-full text-slate-100 bg-slate-900 size-20'>
                            02
                        </div>
                        <div className='font-semibold'>Add to Cart</div>
                        <div className='my-1 text-justify'>easily add books they are interested in to a virtual shopping cart without committing to an immediate purchase.</div>
                    </div>
                </div>
                <div className='flex justify-around'>
                    <div className='w-2/5 p-4 mt-8 text-start bg-slate-300 '>
                        <div className='p-3 pt-6 my-1 text-3xl text-center rounded-full text-slate-100 bg-slate-900 size-20'>
                            03
                        </div>
                        <div className='font-semibold'>Multiple Payment Options</div>
                        <div className='my-1 text-justify'>various payment methods: credit/debit cards, PayPal, Apple Pay, Google Pay</div>
                    </div>
                    <div className='w-2/5 p-4 mt-8 text-start bg-slate-300 '>
                        <div className='p-3 pt-6 my-1 text-3xl text-center rounded-full text-slate-100 bg-slate-900 size-20'>
                            04
                        </div>
                        <div className='font-semibold'> Customer Feedback</div>
                        <div className='my-1 text-justify'>a summary of ratings and reviews for items directly in the cart, helping them make final decisions.</div>
                    </div>
                </div>
            </section>

            <section>
                <div className='flex mt-28'>
                    <div className='w-1/2 mx-10 mt-8 ml-24 text-center' >
                        <div >WHAT WE DO</div>
                        <div className='my-4 text-xl font-bold'>The writer must write with his eyes on the reader’s eyes</div>
                        <p className='text-center'>We connected a bond of creativity, understanding, and shared imagination.Every story told by a writer becomes a conversation that never ends, as readers continue to listen with their hearts.
                            In the space between writer and reader, a spark of creativity ignites. Every story shared becomes a lasting conversation, where hearts and minds meet, forever echoing in the stories we carry within.
                        </p>
                    </div>

                    <div className='items-center w-3/5' >
                        <img className='h-3/4' src="https://media.istockphoto.com/id/1210557301/photo/magic-book-open.jpg?s=612x612&w=0&k=20&c=2T9x_Z_by3QEeo2DdPOapMUi545Zi10V-eDwg6ToUoI=" alt="" />
                    </div>
                </div>
            </section>

            <div className="bg-white">
                <div className="py-24 mx-auto max-w-7xl sm:px-6 sm:py-32 lg:px-8 ">
                    <div className="relative px-6 pt-16 overflow-hidden shadow-2xl bg-sky-900 isolate sm:rounded-3xl sm:px-16 md:pt-24 lg:flex lg:gap-x-20 lg:px-24 lg:pt-0">
                        <svg
                            viewBox="0 0 1024 1024"
                            aria-hidden="true"
                            className="absolute top-1/2 left-1/2 -z-10 size-[64rem] -translate-y-1/2 [mask-image:radial-gradient(closest-side,white,transparent)] sm:left-full sm:-ml-80 lg:left-1/2 lg:ml-0 lg:-translate-x-1/2 lg:translate-y-0"
                        >
                            <circle r={512} cx={512} cy={512} fill="url(#759c1415-0410-454c-8f7c-9a820de03641)" fillOpacity="0.7" />
                            <defs>
                                <radialGradient id="759c1415-0410-454c-8f7c-9a820de03641">
                                    <stop stopColor="#7775D6" />
                                    <stop offset={1} stopColor="#E935C1" />
                                </radialGradient>
                            </defs>
                        </svg>
                        <div className="max-w-md mx-auto text-center lg:mx-0 lg:flex-auto lg:py-32 lg:text-left">
                            <h2 className="text-3xl font-semibold tracking-tight text-white text-balance sm:text-4xl">
                                For Every Kind of Reader
                            </h2>
                            <h1 className="mt-2 text-xl font-medium tracking-tight text-white text-balance sm:text-2xl"> "Whether you're into thrillers, romance, or non-fiction, we’ve got you covered."</h1>
                            <p className="mt-6 text-gray-300 text-lg/8 text-pretty">
                                Finding your next book should be exciting, not exhausting! 📚✨ At  Book_Point, we provide handpicked recommendations just for YOU based on what you love to read. Start your reading journey with us today
                            </p>
                            <div className="flex items-center justify-center mt-10 gap-x-6 lg:justify-start">
                                <a
                                    href="/Library"
                                    className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-xs hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                >
                                    Get started
                                </a>
                                <a href="#" className="font-semibold text-white text-sm/6">
                                    Learn more <span aria-hidden="true">→</span>
                                </a>
                            </div>
                        </div>
                        <div className="relative mt-16 h-2/5 lg:mt-8">
                            <img
                                alt="App screenshot"
                                src="https://images.unsplash.com/photo-1597167100957-1dfa110c1c14?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHJlYWRpbmclMjBib29rfGVufDB8fDB8fHww"
                                width={1824}
                                height={1080}
                                className="absolute top-0 left-0 w-[57rem] max-w-none rounded-md bg-white/5 ring-1 ring-white/10"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div>
                <div className="py-8 bg-white sm:py-32">
                    <div className="px-6 mx-auto max-w-7xl lg:px-8">
                        <h2 className="font-semibold text-center text-gray-900 text-lg/8">
                            Trusted by the world’s most innovative teams
                        </h2>
                        <div className="grid items-center max-w-lg grid-cols-4 mx-auto mt-10 gap-x-8 gap-y-10 sm:max-w-xl sm:grid-cols-6 sm:gap-x-10 lg:mx-0 lg:max-w-none lg:grid-cols-5">
                            <img
                                alt="Transistor"
                                src="https://tailwindcss.com/plus-assets/img/logos/158x48/transistor-logo-gray-900.svg"
                                width={158}
                                height={48}
                                className="object-contain w-full col-span-2 max-h-12 lg:col-span-1"
                            />
                            <img
                                alt="Reform"
                                src="https://tailwindcss.com/plus-assets/img/logos/158x48/reform-logo-gray-900.svg"
                                width={158}
                                height={48}
                                className="object-contain w-full col-span-2 max-h-12 lg:col-span-1"
                            />
                            <img
                                alt="Tuple"
                                src="https://tailwindcss.com/plus-assets/img/logos/158x48/tuple-logo-gray-900.svg"
                                width={158}
                                height={48}
                                className="object-contain w-full col-span-2 max-h-12 lg:col-span-1"
                            />
                            <img
                                alt="SavvyCal"
                                src="https://tailwindcss.com/plus-assets/img/logos/158x48/savvycal-logo-gray-900.svg"
                                width={158}
                                height={48}
                                className="object-contain w-full col-span-2 max-h-12 sm:col-start-2 lg:col-span-1"
                            />
                            <img
                                alt="Statamic"
                                src="https://tailwindcss.com/plus-assets/img/logos/158x48/statamic-logo-gray-900.svg"
                                width={158}
                                height={48}
                                className="object-contain w-full col-span-2 col-start-2 max-h-12 sm:col-start-auto lg:col-span-1"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    )
}

export default About
