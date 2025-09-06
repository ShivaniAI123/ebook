import React from "react";
import Navbar from "./Navbar";
import Slider from "react-slick";
import Footer from "./Footer";

// Custom Prev Button
const PrevArrow = ({ onClick }) => (
    <button
        onClick={onClick}
        className="btn btn-circle absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-gray-700 text-white hover:bg-gray-800"
    >
        ❮
    </button>
);

// Custom Next Button
const NextArrow = ({ onClick }) => (
    <button
        onClick={onClick}
        className="btn btn-circle absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-blue-600 text-white hover:bg-blue-700"
    >
        ❯
    </button>
);
export default function SimpleSlider() {
    var settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        prevArrow: <PrevArrow />, // ✅ Custom button
        nextArrow: <NextArrow />, // ✅ Custom button

    };
    var settings2 = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 4,
        initialSlide: 0,
        prevArrow: <PrevArrow />, // ✅ Custom button
        nextArrow: <NextArrow />, // ✅ Custom button
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    initialSlide: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };
    var settings3 = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 4,
        initialSlide: 0,

        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    initialSlide: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };
    var settings4 = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 6,
        slidesToScroll: 6,
        initialSlide: 0,
        prevArrow: <PrevArrow />, // ✅ Custom button
        nextArrow: <NextArrow />, // ✅ Custom button
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 6,
                    slidesToScroll: 6,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    initialSlide: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };
    return (
        <>
            <Navbar/>
            <Slider {...settings}>
                <div id="#slide1" className=" bg-[url('https://images.unsplash.com/photo-1588580000645-4562a6d2c839?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bGlicmFyeSUyMGJvb2tzfGVufDB8fDB8fHww')] bg-cover mt-16 bg-center h-screen  ">

                    <div className="hero-overlay">

                        <div className="flex items-center justify-center h-screen max-w-md mx-auto ">
                            <div className="text-center">

                                <h1 className="mb-4 text-4xl font-bold text-white">
                                    Welcome to My Website
                                </h1 >
                                <p className="mt-4 text-xl text-center text-white ">Save space, save trees, and save money while still enjoying the full library experience—all in one digital platform.</p>

                                <div className="absolute flex justify-between transform -translate-y-1/2 text-slate-100 left-5 right-5 top-1/2">
                                    <a href="#slide8" className="btn btn-circle">❮</a>
                                    <a href="#slide2" className="btn btn-circle">❯</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="#slide2" className="bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKA1p_d_SIuk6PLsoTxsfX3saFJRALDYb7uvQtmSNl5fzpyjLyo1HFQQDyVSkev_CKj-8&usqp=CAU')] bg-cover mt-16 bg-center h-screen ">
                    <div className="flex items-center justify-center h-screen max-w-md mx-auto">
                        <div className="text-center">
                            <h1 className="mb-4 text-4xl font-bold text-white">
                                Welcome to My Website
                            </h1 >
                            <p className="mt-4 text-xl text-center text-white ">Experience the freedom of reading anywhere, whether on a morning commute, cozy bed, or while traveling the world.</p>

                        </div>
                    </div>
                </div>

                <div id="#slide3" className="bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-xGh4mU2fwpcx5tXP_6BnNt2Fzl-dWsSAYQ&s')] bg-cover mt-16 bg-center h-screen ">
                    <div className="flex items-center justify-center h-screen max-w-md mx-auto">
                        <div className="text-center">
                            <h1 className="mb-4 text-4xl font-bold text-white">
                                Welcome to My Website
                            </h1 >
                            <p className="mt-4 text-xl text-center text-white ">Turn idle moments into opportunities for adventure, knowledge, and personal growth with ebooks that move with you.</p>
                        </div>
                    </div>
                </div>

                <div id="#slide4" className="bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0f-Y2UEStuCAkYRiWuYn2PtmBXHHJoKRrXQ&s')] bg-cover mt-16 bg-center h-screen ">
                    <div className="flex items-center justify-center h-screen max-w-md mx-auto">
                        <div className="text-center">
                            <h1 className="mb-4 text-4xl font-bold text-white">
                                Welcome to My Website
                            </h1 >
                            <p className="mt-4 text-xl text-center text-white ">Join a global community of readers who are embracing the future of reading—anytime, anywhere, and on any device.</p>
                        </div>
                    </div>
                </div>

                <div id="#slide5" className="bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1fh2lLCzeEeA56HOvBYm6AE8GkUFglnMFoQ&s')] bg-cover mt-16 bg-center h-screen ">
                    <div className="flex items-center justify-center h-screen max-w-md mx-auto">
                        <div className="text-center">
                            <h1 className="mb-4 text-4xl font-bold text-white">
                                Welcome to My Website
                            </h1 >
                            <p className="mt-4 text-xl text-center text-white ">Never lose track of a favorite story or important reference again—our digital library keeps everything organized and accessible.</p>
                        </div>
                    </div>
                </div>

                <div id="#slide6" className="bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJRhOhQgudOsvb3MxKfKbXOLk9gw2Y0JzHEQ&s')] bg-cover mt-16 bg-center h-screen ">
                    <div className="flex items-center justify-center h-screen max-w-md mx-auto">
                        <div className="text-center">
                            <h1 className="mb-4 text-4xl font-bold text-white">
                                Welcome to My Website
                            </h1 >
                            <p className="mt-4 text-xl text-center text-white ">Expand your horizons and fuel your curiosity with ebooks that make knowledge, stories, and learning accessible instantly.</p>
                        </div>
                    </div>
                </div>

                <div id="#slide7" className="bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZsOUo8GwnMjQU120IGX3qcR1hEEjdRuqrwQ&s')] bg-cover mt-16 bg-center h-screen ">
                    <div className="flex items-center justify-center h-screen max-w-md mx-auto">
                        <div className="text-center">
                            <h1 className="mb-4 text-4xl font-bold text-white">
                                Welcome to My Website
                            </h1 >
                            <p className="mt-4 text-xl text-center text-white ">ransform your reading habits and experience the joy of unlimited stories, knowledge, and adventures—all from a single platform.</p>
                        </div>
                    </div>
                </div>

                <div id="#slide8" className="bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSt7XRRXOcRpbRcUrD9wW5cEYSSJ7K4Q3rlJQ&s')] bg-cover mt-16 bg-center h-screen ">
                    <div className="flex items-center justify-center h-screen max-w-md mx-auto">
                        <div className="text-center">
                            <h1 className="mb-4 text-4xl font-bold text-white">
                                Welcome to My Website
                            </h1 >
                            <p className="mt-4 text-xl text-center text-white ">Step into a world where every book you’ve ever dreamed of is just a click away, ready to transport you anywhere, anytime.</p>
                        </div>
                    </div>
                </div>

            </Slider>



            <div className="mt-14">
                <div className="font-bold text-[50px] text-center">Always Famous Books </div>
                <div className=" slider-container">
                    <Slider {...settings2}>
                        <div>
                            <h3><div className="shadow-sm card bg-base-100 w-80">
                                <figure className="mt-4">
                                    <img
                                        src="https://d1pwnu15mzvjms.cloudfront.net/210x320/9781504044486.jpg?w=256"
                                        alt="Shoes" />
                                </figure>
                                <div className="card-body">
                                    <h2 className="card-title">
                                        Don Quixote
                                    </h2>
                                    <p>By Miguel de Cervantes</p>
                                    <div className="flex ">
                                        <button className="mr-8 text-slate-600">45632 views</button>
                                        <div className="flex justify-end text-slate-700">
                                            <button><i class="fa-solid fa-cart-shopping"></i></button>
                                        </div>
                                    </div>
                                    <div className="flex ">
                                        <button className="mr-8 font-bold">$345</button>
                                        <div className="flex justify-end ">
                                            <button className="p-1 px-2 bg-green-700 rounded-xl text-slate-100">4.2 <i class="fa-solid fa-star"></i></button>
                                        </div>
                                    </div>

                                </div>
                            </div></h3>
                        </div>
                        <div>
                            <h3><div className="shadow-sm card bg-base-100 w-80">
                                <figure className="mt-4">
                                    <img
                                        src="https://d1pwnu15mzvjms.cloudfront.net/210x320/9781480441187.jpg?w=256"
                                        alt="Shoes" />
                                </figure>
                                <div className=" card-body">
                                    <h2 className="card-title">
                                        A Tale of Two Cities

                                    </h2>
                                    <p>By Charles Dickens</p>
                                    <div className="flex ">
                                        <button className="mr-8 text-slate-600">45632 views</button>
                                        <div className="flex justify-end text-slate-700">
                                            <button><i class="fa-solid fa-cart-shopping"></i></button>
                                        </div>
                                    </div>
                                    <div className="flex ">
                                        <button className="mr-8 font-bold">$345</button>
                                        <div className="flex justify-end ">
                                            <button className="p-1 px-2 bg-green-700 rounded-xl text-slate-100">4.2 <i class="fa-solid fa-star"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </div></h3>
                        </div>
                        <div>
                            <h3><div className="shadow-sm card bg-base-100 w-80">
                                <figure className="mt-4">
                                    <img
                                        src="https://orion-uploads.openroadmedia.com/sm_f7e651-tolkien-lordoftherings.jpg?w=256"
                                        alt="Shoes" />
                                </figure>
                                <div className="card-body">
                                    <h2 className="card-title">
                                        Lord of the Rings

                                    </h2>
                                    <p>By J.R.R. Tolkien</p>
                                    <div className="flex ">
                                        <button className="mr-8 text-slate-600">45632 views</button>
                                        <div className="flex justify-end text-slate-700">
                                            <button><i class="fa-solid fa-cart-shopping"></i></button>
                                        </div>
                                    </div>
                                    <div className="flex ">
                                        <button className="mr-8 font-bold">$345</button>
                                        <div className="flex justify-end ">
                                            <button className="p-1 px-2 bg-green-700 rounded-xl text-slate-100">4.2 <i class="fa-solid fa-star"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </div></h3>
                        </div>
                        <div>
                            <h3><div className="shadow-sm card bg-base-100 w-80">
                                <figure className="mt-4">
                                    <img
                                        src="https://orion-uploads.openroadmedia.com/sm_9333ba5b72d2-hp.jpg?w=256"
                                        alt="Shoes" />
                                </figure>
                                <div className="card-body">
                                    <h2 className="card-title">
                                        Harry Potter and the Sorcerer's Stone

                                    </h2>
                                    <p>By J.K. Rowling</p>
                                    <div className="flex ">
                                        <button className="mr-8 text-slate-600">45632 views</button>
                                        <div className="flex justify-end text-slate-700">
                                            <button><i class="fa-solid fa-cart-shopping"></i></button>
                                        </div>
                                    </div>
                                    <div className="flex ">
                                        <button className="mr-8 font-bold">$345</button>
                                        <div className="flex justify-end ">
                                            <button className="p-1 px-2 bg-green-700 rounded-xl text-slate-100">4.2 <i class="fa-solid fa-star"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </div></h3>
                        </div>
                        <div>
                            <h3><div className="shadow-sm card bg-base-100 w-80">
                                <figure className="mt-4">
                                    <img
                                        src="https://d1pwnu15mzvjms.cloudfront.net/210x320/B079C41LZ8.jpg?w=256"
                                        alt="Shoes" />
                                </figure>
                                <div className="card-body">
                                    <h2 className="card-title">
                                        Ben-Hur: A Tale of the Christ
                                    </h2>
                                    <p>By Lewis Wallace</p>
                                    <div className="flex ">
                                        <button className="mr-8 text-slate-600">45632 views</button>
                                        <div className="flex justify-end text-slate-700">
                                            <button><i class="fa-solid fa-cart-shopping"></i></button>
                                        </div>
                                    </div>
                                    <div className="flex ">
                                        <button className="mr-8 font-bold">$345</button>
                                        <div className="flex justify-end ">
                                            <button className="p-1 px-2 bg-green-700 rounded-xl text-slate-100">4.2 <i class="fa-solid fa-star"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </div></h3>
                        </div>
                        <div>
                            <h3><div className="shadow-sm card bg-base-100 w-80">
                                <figure className="mt-4">
                                    <img
                                        src="https://orion-uploads.openroadmedia.com/sm_f0c7b1170f93-968.jpg?w=256"
                                        alt="Shoes" />
                                </figure>
                                <div className="card-body">
                                    <h2 className="card-title">
                                        The Da Vinci Code
                                    </h2>
                                    <p>By Dan Brown</p>
                                    <div className="flex ">
                                        <button className="mr-8 text-slate-600">45632 views</button>
                                        <div className="flex justify-end text-slate-700">
                                            <button><i class="fa-solid fa-cart-shopping"></i></button>
                                        </div>
                                    </div>
                                    <div className="flex ">
                                        <button className="mr-8 font-bold">$345</button>
                                        <div className="flex justify-end ">
                                            <button className="p-1 px-2 bg-green-700 rounded-xl text-slate-100">4.2 <i class="fa-solid fa-star"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </div></h3>
                        </div>
                        <div>
                            <h3><div className="shadow-sm card bg-base-100 w-80">
                                <figure className="mt-4">
                                    <img
                                        src="https://d1pwnu15mzvjms.cloudfront.net/210x320/9781497679276.jpg?w=256"
                                        alt="Shoes" />
                                </figure>
                                <div className="card-body">
                                    <h2 className="card-title">
                                        Pinocchio
                                    </h2>
                                    <p>By Carlo Collodi</p>
                                    <div className="flex ">
                                        <button className="mr-8 text-slate-600">45632 views</button>
                                        <div className="flex justify-end text-slate-700">
                                            <button><i class="fa-solid fa-cart-shopping"></i></button>
                                        </div>
                                    </div>
                                    <div className="flex ">
                                        <button className="mr-8 font-bold">$345</button>
                                        <div className="flex justify-end ">
                                            <button className="p-1 px-2 bg-green-700 rounded-xl text-slate-100">4.2 <i class="fa-solid fa-star"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </div></h3>
                        </div>
                        <div>
                            <h3><div className="shadow-sm card bg-base-100 w-80">
                                <figure className="mt-4">
                                    <img
                                        src="https://d1pwnu15mzvjms.cloudfront.net/210x320/the-alchemist-38.jpg?w=256"
                                        alt="Shoes" />
                                </figure>
                                <div className="card-body">
                                    <h2 className="card-title">
                                        The Alchemist
                                    </h2>
                                    <p>By Paulo Coelho</p>
                                    <div className="flex ">
                                        <button className="mr-8 text-slate-600">45632 views</button>
                                        <div className="flex justify-end text-slate-700">
                                            <button><i class="fa-solid fa-cart-shopping"></i></button>
                                        </div>
                                    </div>
                                    <div className="flex ">
                                        <button className="mr-8 font-bold">$345</button>
                                        <div className="flex justify-end ">
                                            <button className="p-1 px-2 bg-green-700 rounded-xl text-slate-100">4.2 <i class="fa-solid fa-star"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </div></h3>
                        </div>
                    </Slider>
                </div>
            </div>
            <hr />

            <div className="font-bold text-[50px] text-center my-14">popular Authors</div>
            <div className="slider-container">
                <Slider {...settings4}>
                    <div className="mx-10">
                        <a href="#">
                            <div>
                                <img className="border-2 rounded-full  border-slate-950 w-28" src="https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcS3bDP-AbnH7l2pjO-SwJkEFQu9dxDE6V8wyJ_5x_lfkVpTMA80" alt="" />
                                <h1>J. K. Rowling</h1>
                            </div>
                        </a>
                    </div>
                    <div className="mx-10">
                        <div>
                            <img className="border-2 rounded-full  border-slate-950 w-28" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFNn6FcqJgnTCBDjX9vK_qRnle-dHO1Jp7uEEqISfNOm8bbjoW" alt="" />
                            <h1>Stephen King</h1>
                        </div>
                    </div>
                    <div className="mx-10">
                        <div>
                            <img className="border-2 rounded-full  border-slate-950 w-28" src="https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTFKxyupeOq87qCom0DMFubgSlxLfCqlxmtGtZ2iXjXe2Ep-Bmp" alt="" />
                            <h1>Margaret Atwood</h1>
                        </div>
                    </div>
                    <div className="mx-10">
                        <div>
                            <img className="border-2 rounded-full  border-slate-950 w-28" src="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTyPYwmgxQj5zLV24gIHIDx5okKeeAW-aGJsZOXdAETJjXbLLCz" alt="" />
                            <h1>Nora Roberts</h1>
                        </div>
                    </div>
                    <div className="mx-10">
                        <div>
                            <img className="border-2 rounded-full  border-slate-950 w-28" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvzLmltqNeURHX2kx73T0g6Nq3M04X4ltcSwuXpi7xzNVcTHUv" alt="" />
                            <h1>Franz Kafka</h1>
                        </div>
                    </div>
                    <div className="mx-10">
                        <div>
                            <img className="border-2 rounded-full  border-slate-950 w-28" src="https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcS9WqpoFcKJBqZYjy6M6sYrxowXD0gqIrNAZZgiIGOzOHvbyxpt" alt="" />
                            <h1>Danielle Steel</h1>
                        </div>
                    </div>
                    <div className="mx-10">
                        <div>
                            <img className="border-2 rounded-full  border-slate-950 w-28" src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/John_Grisham_2009.jpg/200px-John_Grisham_2009.jpg" alt="" />
                            <h1>John Grisham</h1>
                        </div>
                    </div>
                    <div className="mx-10">
                        <div>
                            <img className="border-2 rounded-full  border-slate-950 w-28" src="https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSMkXpILgHZR7LKuGSGnY3zJgLntR4Dk38utUSj3k_k5Nap7U_b" alt="" />
                            <h1>Agatha Christie</h1>
                        </div>
                    </div>
                    <div className="mx-10">
                        <div>
                            <img className="border-2 rounded-full  border-slate-950 w-28" src="https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRBL_FzuNhgn58lqPgmJa4YqfWEYaV9NXauuCvVTxyhjzWg6AuW" alt="" />
                            <h1>John Ronald Reuel Tolkien</h1>
                        </div>
                    </div>
                    <div className="mx-10">
                        <div>
                            <img className="border-2 rounded-full  border-slate-950 w-28" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqYviiqeC2-wZiAudkPo7rxFzskS0w8TEBhay0r09IPAP1kL4f" alt="" />
                            <h1>William Shakespeare</h1>
                        </div>
                    </div>
                    <div className="mx-10">
                        <div>
                            <img className="border-2 rounded-full  border-slate-950 w-28" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFBgkAYDVb8vhVhdh5YBSSv69HiUCBVmQD_oWWWLCxN_ommAiO" alt="" />
                            <h1>Neil Gaiman</h1>
                        </div>
                    </div>
                    <div className="mx-10">
                        <div>
                            <img className="border-2 rounded-full  border-slate-950 w-28" src="https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSkslyURgRm3TRHLgm2zGe6GqLqB_b3fY-IOCG3yMiyvbvNuf1J" alt="" />
                            <h1>Colleen Hoover</h1>
                        </div>
                    </div>
                </Slider>
            </div>
            <div className="flex justify-center items-center mt-6">
                <a href="/Auther">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded">
                        Choose Auther
                    </button>
                </a>

            </div>

            <div className="container">
                <div className="font-bold text-[50px] text-center mt-10">Browse genres</div>
                <div className="mt-10 ml-20 slider-container">
                    <Slider {...settings3}>
                        <div >
                            <div className="w-64 shadow-lg shadow-slate-600 card bg-base-100">
                                <figure className="flex-col">
                                    <div>
                                        <a href="/Psycology">
                                            <img
                                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGa30C8ujUgQV7S68a-08Jn_cbXRQgAJqoGP2FQW85k0HqedExkRUS7miqZ3ZkdWJps3I&usqp=CAU"
                                                alt="Shoes" /></a>
                                    </div>
                                    <div className="p-1 font-bold">Psycology</div>

                                </figure>

                            </div>
                        </div>
                        <div>
                            <div className="w-64 shadow-lg shadow-slate-600 card bg-base-100">
                                <figure className="flex-col">
                                    <a href="/Business">
                                        <img
                                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2lxLo1gde0_gmiql8DJ-vsNcPfoySHalyvg&s"
                                            alt="Shoes" />
                                        <div className="p-1 font-bold">Buisiness</div></a>
                                </figure>

                            </div>
                        </div>
                        <div>
                            <div className="w-64 shadow-lg shadow-slate-600 card bg-base-100">
                                <figure className="flex-col">
                                    <a href="/History">
                                        <img
                                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReiORP0DkG10a7I4iRAnrPv60fd_-SYA-evQ&s"
                                            alt="Shoes" />
                                        <div className="p-1 font-bold">History</div>
                                    </a>

                                </figure>

                            </div>
                        </div>
                        <div>
                            <div className="w-64 shadow-lg shadow-slate-600 card bg-base-100">
                                <figure className="flex-col">
                                    <a href="/Mystery">
                                        <img
                                            src="https://www.silverblade.net/wp-content/uploads/2024/09/7-Garrett-Carroll.jpg"
                                            alt="Shoes" />
                                        <div className="p-1 font-bold">Mystery</div>
                                    </a>

                                </figure>

                            </div>
                        </div>

                    </Slider>
                </div>
                <div className="mt-10 ml-20 slider-container">
                    <Slider {...settings3}>
                        <div>
                            <div className="w-64 shadow-lg shadow-slate-600 card bg-base-100">
                                <figure className="flex-col">
                                    <a href="/Horror">
                                        <img
                                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLrvAYlLY9Te9pU9L25PBM-KPSM1Ejb0lzcw&s"
                                            alt="Shoes" />
                                        <div className="p-1 font-bold">Horror</div>
                                    </a>

                                </figure>

                            </div>
                        </div>
                        <div>
                            <div className="w-64 shadow-lg shadow-slate-600 card bg-base-100">
                                <figure className="flex-col">
                                    <a href="/Life">
                                        <img
                                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIast29UBhT2s9tPpNciFkoO2JzSKGMbEBzQ&s"
                                            alt="Shoes" />
                                        <div className="p-1 font-bold">Life</div>
                                    </a>

                                </figure>

                            </div>
                        </div>
                        <div>
                            <div className="w-64 shadow-lg shadow-slate-600 card bg-base-100">
                                <figure className="flex-col">
                                    <a href="/Fantasy">
                                        <img
                                            src="https://manybooks.net/sites/default/files/styles/465x295sc/public/2017-12/genre-7.png?itok=D-eS0PNM"
                                            alt="Shoes" />
                                        <div className="p-1 font-bold">Fantasy</div>
                                    </a>

                                </figure>

                            </div>
                        </div>
                        <div>
                            <div className="w-64 shadow-lg shadow-slate-600 card bg-base-100">
                                <figure className="flex-col">
                                    <a href="/Success">
                                        <img
                                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwO2a7UsAzDz6KG2u9ZyEA4KXIA1mjRu380A&s"
                                            alt="Shoes" />
                                        <div className="p-1 font-bold">Success</div>
                                    </a>

                                </figure>

                            </div>
                        </div>

                    </Slider>
                </div>
                <div className="mt-10 ml-20 slider-container">
                    <Slider {...settings3}>
                        <div>
                            <div className="w-64 shadow-lg shadow-slate-600 card bg-base-100">
                                <figure className="flex-col">
                                    <a href="/Cartoon">
                                        <img
                                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSzT96_OoOxAbK7yeefAIH46xDW-uFaz9TiQ&s"
                                            alt="Shoes" />
                                        <div className="p-1 font-bold">Cartoon</div>
                                    </a>

                                </figure>

                            </div>
                        </div>
                        <div>
                            <div className="w-64 shadow-lg shadow-slate-600 card bg-base-100">
                                <figure className="flex-col">
                                    <a href="/Adult">
                                        <img
                                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSilA9SBxRoNaPFy7JzlIahPayYir2u2fjYjA&s"
                                            alt="Shoes" />
                                        <div className="p-1 font-bold">Young Adult</div>
                                    </a>

                                </figure>

                            </div>
                        </div>
                        <div>
                            <div className="w-64 shadow-lg shadow-slate-600 card bg-base-100">
                                <figure className="flex-col">
                                    <a href="/Tech">
                                        <img
                                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZWv3kxun6ts7m8UpU7YsfH79yir1TlMs7iQ&s"
                                            alt="Shoes" />
                                        <div className="p-1 font-bold">Technology</div>
                                    </a>
                                </figure>

                            </div>
                        </div>
                        <div>
                            <div className="w-64 shadow-lg shadow-slate-600 card bg-base-100">
                                <figure className="flex-col">
                                    <a href="/Culture">
                                        <img
                                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaG70ylluhZLd9GVxAUo1jucn7qchU8WQxWA&s"
                                            alt="Shoes" />
                                        <div className="p-1 font-bold"> Culture</div>
                                    </a>

                                </figure>

                            </div>
                        </div>

                    </Slider>
                </div>
            </div>

            <div>
                <section className="relative px-6 py-24 overflow-hidden bg-white isolate sm:py-32 lg:px-8">
                    <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,var(--color-indigo-100),white)] opacity-20" />
                    <div className="absolute inset-y-0 right-1/2 -z-10 mr-16 w-[200%] origin-bottom-left skew-x-[-30deg] bg-white ring-1 shadow-xl shadow-indigo-600/100 ring-indigo-50 sm:mr-28 lg:mr-0 xl:mr-16 xl:origin-center" />
                    <div className="max-w-2xl mx-auto text-center lg:max-w-4xl">

                        <figure className="mt-10">
                            <blockquote className="font-semibold text-center text-gray-900 text-xl/8 sm:text-2xl/9">
                                <p>
                                    “When I look back, I am so impressed again with the life-giving power of literature. If I were a young person today, trying to gain a sense of myself in the world, I would do that again by reading, just as I did when I was young.”
                                </p>
                            </blockquote>
                            <div className="flex items-center justify-center mt-4 space-x-3 text-base">
                                <div className="font-semibold text-gray-900">  -Maya Angelou</div>
                                <svg width={3} height={3} viewBox="0 0 2 2" aria-hidden="true" className="fill-gray-900">
                                    <circle r={1} cx={1} cy={1} />
                                </svg>
                                <div className="text-gray-700">American memoirist and poet
                                </div>
                            </div>
                            <figcaption className="mt-10">
                                <img
                                    alt=""
                                    src="https://i.pinimg.com/550x/8d/52/c5/8d52c5c35382908832ffedb21c1e63b0.jpg"
                                    className="mx-auto border-2 border-solid rounded-full border-slate-900 size-20"
                                />
                                <a href='/' className="text-2xl btn btn-ghost">Books_Point</a>

                            </figcaption>
                        </figure>
                    </div>
                </section>
            </div>

            <div className="h-56 p-12 text-center bg-slate-900 text-slate-100">
                <aside>
                    <svg
                        width="50"
                        height="50"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                        fillRule="evenodd"
                        clipRule="evenodd"
                        className="inline-block fill-current">
                        <path
                            d="M22.672 15.226l-2.432.811.841 2.515c.33 1.019-.209 2.127-1.23 2.456-1.15.325-2.148-.321-2.463-1.226l-.84-2.518-5.013 1.677.84 2.517c.391 1.203-.434 2.542-1.831 2.542-.88 0-1.601-.564-1.86-1.314l-.842-2.516-2.431.809c-1.135.328-2.145-.317-2.463-1.229-.329-1.018.211-2.127 1.231-2.456l2.432-.809-1.621-4.823-2.432.808c-1.355.384-2.558-.59-2.558-1.839 0-.817.509-1.582 1.327-1.846l2.433-.809-.842-2.515c-.33-1.02.211-2.129 1.232-2.458 1.02-.329 2.13.209 2.461 1.229l.842 2.515 5.011-1.677-.839-2.517c-.403-1.238.484-2.553 1.843-2.553.819 0 1.585.509 1.85 1.326l.841 2.517 2.431-.81c1.02-.33 2.131.211 2.461 1.229.332 1.018-.21 2.126-1.23 2.456l-2.433.809 1.622 4.823 2.433-.809c1.242-.401 2.557.484 2.557 1.838 0 .819-.51 1.583-1.328 1.847m-8.992-6.428l-5.01 1.675 1.619 4.828 5.011-1.674-1.62-4.829z"></path>
                    </svg>
                    <p className="font-bold">
                        ACME Industries Ltd.
                        <br />
                        Providing reliable tech since 1992
                    </p>

                </aside>

            </div>

            <Footer />
        </>
    );
}