import React from "react";
import Slider from "react-slick";
import Navbar from "./Navbar";

function Psycology() {
  var settings2 = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 4,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <>
      <Navbar />
      <div className="mt-24 slider-container my-8">
        <h1 className="flex items-center justify-center pb-4 text-3xl font-bold md:text-4xl">
         Horror Books
        </h1>
        <Slider {...settings2}>
          <div>
            <h3>
              <div className="shadow-sm card bg-base-100 ">
                <div className="card-body">
                  <h2 className=" card-title">Dracula</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/71E4H-r1swL._AC_UY218_.jpg"
                    alt="Book"
                  />
                </figure>
              </div>
            </h3>
          </div>
          <div>
            <h3>
              <div className="shadow-sm card bg-base-100 ">
                <div className="card-body">
                  <h2 className=" card-title">Frankenstein</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/51MumATuCAL._AC_UY218_.jpg"
                    alt="Book"
                  />
                </figure>
              </div>
            </h3>
          </div>
          <div>
            <h3>
              <div className="shadow-sm card bg-base-100 ">
                <div className="card-body">
                  <h2 className=" card-title">IT</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/91QQu3SGAWL._AC_UY218_.jpg"
                    alt="Book"
                  />
                </figure>
              </div>
            </h3>
          </div>
          <div>
            <h3>
              <div className="shadow-sm card bg-base-100 ">
                <div className="card-body">
                  <h2 className=" card-title">The Shining</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/81zqohMOk-L._AC_UY218_.jpg"
                    alt="Book"
                  />
                </figure>
              </div>
            </h3>
          </div>
          <div>
            <h3>
              <div className="shadow-sm card bg-base-100 ">
                <div className="card-body">
                  <h2 className=" card-title">Bird Box</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/81QQBJu1voL._AC_UY218_.jpg"
                    alt="Book"
                  />
                </figure>
              </div>
            </h3>
          </div>
          <div>
            <h3>
              <div className="shadow-sm card bg-base-100 ">
                <div className="card-body">
                  <h2 className=" card-title">Hell House </h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/81EYI-1i1dL._AC_UY218_.jpg"
                    alt="Book"
                  />
                </figure>
              </div>
            </h3>
          </div>
        </Slider>
        <Slider {...settings2}>
          <div>
            <h3>
              <div className="shadow-sm card bg-base-100 ">
                <div className="card-body">
                  <h2 className=" card-title">Carmilla</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/71mOjLsuS8L._AC_UY218_.jpg"
                    alt="Book"
                  />
                </figure>
              </div>
            </h3>
          </div>
          <div>
            <h3>
              <div className="shadow-sm card bg-base-100 ">
                <div className="card-body">
                  <h2 className=" card-title">The Girl Next Door</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/61PwDjk-jWL._AC_UY218_.jpg"
                    alt="Book"
                  />
                </figure>
              </div>
            </h3>
          </div>
          <div>
            <h3>
              <div className="shadow-sm card bg-base-100 ">
                <div className="card-body">
                  <h2 className=" card-title">Behind Closed Doors</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/61q4z697LPL._AC_UY218_.jpg"
                    alt="Book"
                  />
                </figure>
              </div>
            </h3>
          </div>
          <div>
            <h3>
              <div className="shadow-sm card bg-base-100 ">
                <div className="card-body">
                  <h2 className=" card-title">Pet Sematary</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/815cT8CLaKL._AC_UY218_.jpg"
                    alt="Book"
                  />
                </figure>
              </div>
            </h3>
          </div>
          <div>
            <h3>
              <div className="shadow-sm card bg-base-100 ">
                <div className="card-body">
                  <h2 className=" card-title">House of Leaves</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/71CCbGpwWtL._AC_UY218_.jpg"
                    alt="Book"
                  />
                </figure>
              </div>
            </h3>
          </div>
          <div>
            <h3>
              <div className="shadow-sm card bg-base-100 ">
                <div className="card-body">
                  <h2 className=" card-title">The Horror Omnibus</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/71ioy+wMPfL._SY342_.jpg"
                    alt="Book"
                  />
                </figure>
              </div>
            </h3>
          </div>
        </Slider>
       
      </div>
    </>
  );
}

export default Psycology;
