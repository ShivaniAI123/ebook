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
       Books on Culture
        </h1>
        <Slider {...settings2}>
          <div>
            <h3>
              <div className="shadow-sm card bg-base-100 ">
                <div className="card-body">
                  <h2 className=" card-title">The Culture Map</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/71ReFbLwF1L._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Guns, Germs, and Steel</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/81RdveuYXWL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Sapiens: A Brief History of Humankind</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/713jIoMO3UL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Civilization and Its Discontents</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/71v6yw+y0dL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Orientalism</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/91xr0Rf4GtL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Martial Races</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/91zHW7Q3vdL._SY385_.jpg"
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
                  <h2 className=" card-title">The Interpretation of Cultures</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/91ivuW7cD-L._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Geography  Thought</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/61s9ecjq6ZL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Imagined Communities</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/51qAF94V40L._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Patterns of Culture</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/210XpK4F+zL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">The Art of Being Human</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/61Sk7DujjEL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Why Nations Fail</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/81aAoRfip+L._AC_UY218_.jpg"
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
