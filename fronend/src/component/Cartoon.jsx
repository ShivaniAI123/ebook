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
        Cartoon Books
        </h1>
        <Slider {...settings2}>
          <div>
            <h3>
              <div className="shadow-sm card bg-base-100 ">
                <div className="card-body">
                  <h2 className=" card-title">Animals Tales From Panchtantra</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/81WCSu2RoJS._SY342_.jpg"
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
                  <h2 className=" card-title">Twilight Hauntings</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/816syUe+iOL._SY425_.jpg"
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
                  <h2 className=" card-title">Teen Titans Go! Figure</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/91EybuUoL8L._SY425_.jpg"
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
                  <h2 className=" card-title">Zippy the Zooming Zebra</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/81N2nbjMHqL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Pencil Case Town</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/71-6MlN+s0L._SY425_.jpg"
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
                  <h2 className=" card-title">City Baby</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/71Q1jj4fkEL._SY342_.jpg"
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
                  <h2 className=" card-title">The Perfect Little Monster</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/511YLKIqB0L._SY342_.jpg"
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
                  <h2 className=" card-title">The Giggle Monster</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/61ac6dR4yYL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Fluffy and the Secret Treehouse</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/61J3Rt2cggL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">The Donut Detectives</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/91w2Tgck0jL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">oggy and the cockroaches</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/81rsH4Hqb5L._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Adventures of Shinchan</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/71VtOztnt9L._SY425_.jpg"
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
