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
          Business Books
        </h1>
        <Slider {...settings2}>
          <div>
            <h3>
              <div className="shadow-sm card bg-base-100 ">
                <div className="card-body">
                  <h2 className=" card-title">Corporate Strategy</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSomd6zo34RykgrpUUsRGzdj80IPfxdXYBdKY20U7rUS4nkWn94E1VFRtyUvnT7E2XWDoFqy5bSGreMLCcdewdrif4M3xy4BmkEWZY_l-08xbs3Yze2zC6c"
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
                  <h2 className=" card-title">Operations Management</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTLgsTMFG2kC53gWOOsChyYiYlwe35GWrj3oWyr3xWl8nCK3UXN94x7AhUsBjHhaxWjJ0xuzT28LxSAMNUVGO6Qu_cj0VhnRPZk5Aaqc3cqgqx9hDqJEeobkg"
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
                  <h2 className=" card-title">Business Models </h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRPuAGkmjnlIvVbIxnntLuY7XVV6c5CkbP-pwSDorxXTJ7iEh5ZyK4r1XhNGE4cBeLZ1ZDoh5sVPP8b2LqwvhIouH3wXHhoT5T0VAbqMUsvsgD_oEmeaM1x"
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
                  <h2 className=" card-title">Competitive Advantage</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/61v6m-bBDpL.jpg"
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
                  <h2 className=" card-title">Global Strategy</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/61cTsqOxMNL.jpg"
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
                  <h2 className=" card-title">Corporate Social Responsibility </h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtX9StL6I-evjMxucl2k64BVM_21N4e5vjuSfJyofBTGcfZKM&s"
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
                  <h2 className=" card-title">Emerging Markets</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/71GBQyVYJBL.jpg"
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
                  <h2 className=" card-title">Business Ethics </h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/81iOVibqPAS.jpg"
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
                  <h2 className=" card-title">Geopolitics and Trade</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/81qtnufn7nL.jpg"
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
                  <h2 className=" card-title">CEO Memoirs</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1457284880i/27220736._SY75_.jpg"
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
                  <h2 className=" card-title">Entrepreneur Stories</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/71DGa1jbIKL._SY425_.jpg"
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
                  <h2 className=" card-title">Lessons from Founders </h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/81NSb9Jy0HL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">HR & Talent Development</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/81i5QtnCyRL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Diversity & Inclusion in the Workplace</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/711P74FIC8L._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Company Culture</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/71bEqKRX8AL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Organizational Psychology</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/71YVs6BI9bL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Economics for Business </h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/41HJ9LAxHtL._SY445_SX342_.jpg"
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
                  <h2 className=" card-title">Stock Market</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/91LxdclLIWL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Marketing & Branding</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/512YiciS74L._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Leadership</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/71MKzz+R+gL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Innovation & Strategy</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/61HJeNykEGL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Productivity & Personal Growth</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/61bfj+-wArL._AC_UY218_.jpg"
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
                  <h2 className=" card-title">Online Business</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/51900dvsVaL._AC_UY218_.jpg"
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
                  <h2 className=" card-title"> Sales & Negotiation</h2>
                </div>
                <figure>
                  <img
                    className="h-72"
                    src="https://m.media-amazon.com/images/I/71aU89DbPqL._AC_UY218_.jpg"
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
