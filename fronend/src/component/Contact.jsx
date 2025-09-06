import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from 'react-hot-toast';
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL

import Navbar from "./Navbar";

function contact() {
    const location = useLocation();
    const from = location.state?.pathname || "/"
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
        const userInfo = {
            fullname: data.fullname,
            mobilenumber: data.mobilenumber,
            email: data.email,
            password: data.password
        }
        await axios.post(`${BACKEND_URL}/user/signup`, userInfo).then((res) => {
            console.log(res.data)
            if (res.data) {
                toast.success('Signup Successfully');
                navigate(from, { replace: true });
            }
            localStorage.setItem("Users", JSON.stringify(res.data.user))
        }).catch((err) => {
            if (err.response) {
                console.log(err);
                toast.error("Error: " + err.response.data.message);
            }
        })
    };

    return (
        <>
            <Navbar />

            <div
                className="hero h-96"
                style={{
                    backgroundImage:
                        "url(https://images.unsplash.com/photo-1516387938699-a93567ec168e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y29udGFjdCUyMHVzfGVufDB8fDB8fHww)",
                }}
            >
                <div className="hero-overlay"> </div>
                <div className='font-bold text-[60px] text-centre text-slate-100 mt-9'>
                    Contact Us
                </div>
            </div>

            <div className="pt-20 flex flex-col items-center overflow-hidden bg-slate-200 ">
                <div className="px-6 mx-auto max-w-7xl lg:px-8">
                    <div className="grid max-w-2xl grid-cols-1 mx-auto gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
                        <div className="lg:pt-4 lg:pr-8">
                            <div className="lg:max-w-lg flex items-center flex-col md:ml-96">
                                
                               
                                    <div

                                        className="absolute inset-x-0 top-[-10rem] -z-10 transform-gpu overflow-hidden md:mt-0 blur-3xl sm:top-[-20rem]"
                                    >
                                        <div
                                            style={{
                                                clipPath:
                                                    'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
                                            }}
                                            className="relative left-1/2 -z-10 aspect-1155/678 w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] bg-linear-to-tr from-[#e082a8] to-[#9089fc] opacity-30 sm:left-[calc(50%-40rem)] sm:w-[72.1875rem]"
                                        />
                                    </div>
                                    <div className='flex h-screen items-center justify-center ml-72'>
                                        <div id="my_modal_3" className="w-[600px]">
                                            <div className=" text-black">
                                                <form method="dialog">
                                                    {/* if there is a button in form, it will close the modal */}
                                                    <Link to="/" className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</Link>
                                                </form>
                                                <h3 className="font-bold text-lg ml-24 text-[24px]">Contact</h3>
                                                {/*name */}
                                                <div className='mt-4 space-y-2'>
                                                    <span className='text-black'>Name</span>
                                                    <br />
                                                    <input  {...register("fullname", { required: true })} type="text" placeholder='Enter your Fullname' className='w-80 px-3 py-1 border rounded-md outline-none' />
                                                    <br />
                                                    {errors.fullname && <span className='text-sm text-red-500'>This field is required</span>}
                                                </div>
                                                {/*number */}
                                                <div className='mt-4 space-y-2'>
                                                    <span>Mobile Number</span>
                                                    <br />
                                                    <input  {...register("mobilenumber", { required: true })} type="Number" placeholder='Enter your Mobile Number' className='w-80 px-3 py-1 border rounded-md outline-none' />
                                                    <br />
                                                    {errors.mobilenumber && <span className='text-sm text-red-500'>This field is required</span>}
                                                </div>
                                                {/*email*/}
                                                <div className='mt-4 space-y-2'>
                                                    <span>Email</span>
                                                    <br />
                                                    <input  {...register("email", { required: true })} type="Email" placeholder='Enter your Email' className='w-80 px-3 py-1 border rounded-md outline-none' />
                                                    <br />
                                                    {errors.email && <span className='text-sm text-red-500'>This field is required</span>}
                                                </div>

                                                {/*password*/}
                                                <div className='mt-4 space-y-2'>
                                                    <span>Password</span>
                                                    <br />
                                                    <input  {...register("password", { required: true })} type="password" placeholder='Enter your Password' className='w-80 px-3 py-1 border rounded-md outline-none' />
                                                    <br />
                                                    {errors.password && <span className='text-sm text-red-500'>This field is required</span>}
                                                </div>
                                                {/*button */}
                                                <form onSubmit={handleSubmit(onSubmit)} method="dialog">
                                                    <div className='flex items-center ml-24 mt-4'>
                                                        <button className='bg-slate-400 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-200'>Let's talk</button>
                                                       
                                                    </div>
                                                </form>
                                            </div>
                                        </div>
                                    </div>
                               
                            </div>
                        </div>

                    </div>
                </div>
            </div>


            <div className="relative py-24 overflow-hidden bg-gray-900 isolate sm:py-32">
                <img
                    alt=""
                    src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&crop=focalpoint&fp-y=.8&w=2830&h=1500&q=80&blend=111827&sat=-100&exp=15&blend-mode=multiply"
                    className="absolute inset-0 object-cover object-right -z-10 size-full md:object-center rounded-sm"
                />
                <div
                    aria-hidden="true"
                    className="hidden sm:absolute sm:-top-10 sm:right-1/2 sm:-z-10 sm:mr-10 sm:block sm:transform-gpu sm:blur-3xl"
                >
                    <div
                        style={{
                            clipPath:
                                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
                        }}
                        className="aspect-1097/845 w-[68.5625rem] bg-linear-to-tr from-[#ff4694] to-[#776fff] opacity-20"
                    />
                </div>
                <div
                    aria-hidden="true"
                    className="absolute -top-52 left-1/2 -z-10 -translate-x-1/2 transform-gpu blur-3xl sm:top-[-28rem] sm:ml-16 sm:translate-x-0 sm:transform-gpu"
                >
                    <div
                        style={{
                            clipPath:
                                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
                        }}
                        className="aspect-1097/845 w-[68.5625rem] bg-linear-to-tr from-[#ff4694] to-[#776fff] opacity-20"
                    />
                </div>
                <div className="px-6 mx-auto max-w-7xl lg:px-8">
                    <div className="max-w-2xl mx-auto lg:mx-0">
                        <h2 className="text-5xl font-semibold tracking-tight text-white sm:text-7xl">Stay Connected with Us</h2>
                        <p className="mt-8 text-lg font-medium text-gray-300 text-pretty sm:text-xl/8">
                            Writing provides a way for the writer to release their inner thoughts and emotions, creating a space for their untold stories to breathe. Reading offers a way for others to escape their present world, transporting them to new, imagined places. Both acts are forms of liberation—one for the writer, one for the reader.
                        </p>
                    </div>

                </div>
            </div>

            <div>
                <div className='flex px-10 py-8 mb-16 text-slate-200 bg-slate-600'>
                    <div className='pr-9 '>
                        <img className='border-none rounded-3xl' src="https://media.istockphoto.com/id/1209552495/photo/technology-connection-concept.jpg?s=612x612&w=0&k=20&c=iQhLpCozuD7ah_I2yq9Fz2EivlngvgEYmRqA37tB67s=" alt="" />
                    </div>
                    <div>
                        <div className='font-bold text-[50px]'>
                            Get in touch
                        </div>
                        <div className='flex text-3xl '>
                            <a href="#" className='mx-2 '>
                                <i class="fa-brands fa-square-facebook"></i>
                            </a>
                            <a href="#" className='mx-2 '>
                                <i class="fa-brands fa-square-instagram"></i>
                            </a>
                            <a href="#" className='mx-2 '>
                                <i class="fa-brands fa-square-twitter"></i>
                            </a>
                            <a href="#" className='mx-2'>
                                <i class="fa-brands fa-youtube "></i>
                            </a>
                        </div>
                        <div className='flex text-lg'>
                            <a href="#" className='mx-2'>
                                <i class="fa-solid fa-phone"></i>
                            </a>
                            <div>8767174600</div>
                        </div>
                        <div className='flex text-lg'>
                            <a href="#" className='mx-2'>
                                <i class="fa-regular fa-envelope"></i>
                            </a>
                            <div>shivanisawargave8@gmail.com</div>
                        </div>
                        <div className='text-lg'>
                            <a href="#" className='mx-2'><i class="fa-solid fa-location-dot"></i></a>
                            <a href="https://maps.app.goo.gl/8E39JHJh42qYR8up7" className='text-center '>Government College of Engineering Nagpur, Mihan Rehabilitation,New Khapri-411108 , Nagpur</a>
                        </div>

                    </div>
                </div>
            </div>

        </>
    )
}

export default contact


