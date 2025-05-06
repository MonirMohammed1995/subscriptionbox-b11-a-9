import React from 'react';
import slider1 from '../assets/slider1.jpg'
import slider2 from '../assets/slider2.jpg'
import slider3 from '../assets/slider3.jpg'
import slider4 from '../assets/slider4.jpg'

const Slider = () => {
  return (
    <div className="carousel w-full h-96 mt-16">
      {/* Slide 1 */}
      <div id="slide1" className="carousel-item relative w-full">
        <img src={slider1} className="w-full object-cover" />
        {/* Text Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white  hero-overlay">
          <h2 className="text-4xl font-bold mb-2">Welcome to Our Platform</h2>
          <p className="text-lg">Experience the best subscription services.</p>
        </div>
        {/* Navigation Buttons */}
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide4" className="btn btn-circle">❮</a>
          <a href="#slide2" className="btn btn-circle">❯</a>
        </div>
      </div>

      {/* Repeat for other slides */}
      <div id="slide2" className="carousel-item relative w-full">
        <img src={slider2} className="w-full object-cover" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white hero-overlay">
          <h2 className="text-4xl font-bold mb-2">Discover New Products</h2>
          <p className="text-lg">Handpicked items delivered to your door.</p>
        </div>
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide1" className="btn btn-circle">❮</a>
          <a href="#slide3" className="btn btn-circle">❯</a>
        </div>
      </div>

      <div id="slide3" className="carousel-item relative w-full">
        <img src={slider3} className="w-full object-cover" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white hero-overlay">
          <h2 className="text-4xl font-bold mb-2">Affordable Plans</h2>
          <p className="text-lg">Flexible pricing for everyone.</p>
        </div>
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide2" className="btn btn-circle">❮</a>
          <a href="#slide4" className="btn btn-circle">❯</a>
        </div>
      </div>

      <div id="slide4" className="carousel-item relative w-full">
        <img src={slider4} className="w-full object-cover" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white hero-overlay">
          <h2 className="text-4xl font-bold mb-2">Join Our Community</h2>
          <p className="text-lg">Be a part of something great.</p>
        </div>
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide3" className="btn btn-circle">❮</a>
          <a href="#slide1" className="btn btn-circle">❯</a>
        </div>
      </div>
    </div>
  );
};

export default Slider;
