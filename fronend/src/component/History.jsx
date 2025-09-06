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
          History Books
        </h1>
        <Slider {...settings2}>
          <div>
            <h3>
              <div className="shadow-sm card bg-base-100 ">
                <div className="card-body">
                  <h2 className=" card-title">History of Medicine</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/91g48GPaJsL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Women’s History</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/61x6hBZ1dcL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Environmental History</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/61NbR6oJgHL._AC_UL320_.jpg"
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
                  <h2 className=" card-title">World History</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://cdn.fcglcdn.com/brainbees/images/products/583x720/10448257a.webp"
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
                  <h2 className=" card-title">History of Education</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/81xtI-NUGSL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">World War I & II </h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/613t9xmbHqL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">American Revolution</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/71d0-bDZqeL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">French Revolution</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/71La4fL4r+L._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Renaissance & Reformation</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/81AlxGmjClL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Prehistoric Art & Culture</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/71FKv44bdgL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Ancient Civilizations</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/71pD2uRQ3jL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Medieval Period</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/71TkABqmZXL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Psychology book</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/91FPHcvW5bL.jpg"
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
                  <h2 className=" card-title">World History </h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://images.meesho.com/images/products/83103192/i37kq_512.avif?width=512"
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
                  <h2 className=" card-title">World History</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/91OqNFaHIeL._AC_UF1000,1000_QL80_.jpg"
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
                  <h2 className=" card-title">World History</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/616dmvFp+yL.jpg"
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
                  <h2 className=" card-title">Psychology book</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/71O3yI65NkL.jpg"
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
                  <h2 className=" card-title">World History </h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/81rDk+WZDOL.jpg"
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
                  <h2 className=" card-title">Psychology book</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/81y0UIp5ExL.jpg"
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
                  <h2 className=" card-title">World History </h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/61LukV5EPhL.jpg"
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
                  <h2 className=" card-title">World History</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/81e-y8dWAmL.jpg"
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
                  <h2 className=" card-title">World History</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQmMG-494SdAHnOET8MRRR5umkGZbzwBmHfowpiohEKmwkONDMu4MNZ9VhWxL91BX2Uod06BwtQPIrlQAEppQAV7dGHDkFZbywfQxvlfVAGaIl8UGmfEyHMEw"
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
                  <h2 className=" card-title">Psychology book</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQaOA5o8fysxNzVd29m61hRuBhCEhZ65S2JsIIWXNDtJMNo046f"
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
                  <h2 className=" card-title">World History </h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/81aslt-1lQL.jpg"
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
