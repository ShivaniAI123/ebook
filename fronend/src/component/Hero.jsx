import React from "react";

function Hero() {
  return (
    <>
      <div
        class="hero min-h-screen"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1521587760476-6c12a4b040da?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bGlicmFyeXxlbnwwfHwwfHx8MA%3D%3D)",
        }}
      >
        <div className="hero-overlay"></div>
        <div className="text-center hero-content text-neutral-content">
          <div className="max-w-md">
            <h1 className="mb-5 text-5xl font-bold">Hello there</h1>
            <p className="mb-5">
              "Nothing is pleasanter than exploring a library." "Libraries store
              the energy that fuels the imagination. They open up windows to the
              world and inspire us to explore and achieve, and contribute to
              improving our quality of life." "The only thing that you
              absolutely have to know, is the location of the library."
            </p>
            <a href="/Library">
              <button className="btn btn-info">Get Started</button>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
