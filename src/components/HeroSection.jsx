import React from "react";
import amazon from "../assets/amazon.png";
import flipkart from '../assets/flipkart@2x.png';
import shoe from '../assets/shoe_image.png';

const HeroSection = () => {
  return (
    <main className="hero container" >

      <div className="hero_content">
        <h1>YOUR FEET DESERVE THE BEST</h1>
        <p>YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.</p>
        <div className="hero_btn">
          <button>Shop now</button>
          <button className="secondary_btn">Category</button>
        </div>
        <div className="shopping">
            <p>Also available On</p>
            <div className="brand_icons">
                <img src={amazon} alt="amazon" />
                <img src={flipkart} alt="" />
            </div>
        </div>
      </div>


      <div className="hero_image">

        <img src={shoe} alt="hero-image" />

      </div>



    </main>




  );
};

export default HeroSection;
