import React from "react";
import "./CropGallery.css";

const cropImages = [
  {
    name: "Wheat",
    img: process.env.PUBLIC_URL + "/crops/wheat.jpeg",
    link: "https://en.wikipedia.org/wiki/Wheat",
  },
  {
    name: "Rice",
    img: process.env.PUBLIC_URL + "/crops/rice.jpeg",
    link: "https://en.wikipedia.org/wiki/Rice",
  },
  {
    name: "Maize",
    img: process.env.PUBLIC_URL + "/crops/maize.jpeg",
    link: "https://en.wikipedia.org/wiki/Maize",
  },
  {
    name: "Cotton",
    img: process.env.PUBLIC_URL + "/crops/cotton.jpeg",
    link: "https://en.wikipedia.org/wiki/Cotton",
  },
  {
    name: "Mustard",
    img: process.env.PUBLIC_URL + "/crops/mustard.jpeg",
    link: "https://en.wikipedia.org/wiki/Mustard",
  },
  {
    name: "Sugarcane",
    img: process.env.PUBLIC_URL + "/crops/sugarcane.jpeg",
    link: "https://en.wikipedia.org/wiki/Sugarcane",
  },
  {
    name: "Gram",
    img: process.env.PUBLIC_URL + "/crops/gram.jpeg",
    link: "https://en.wikipedia.org/wiki/Chickpea",
  },
  {
    name: "Soybean",
    img: process.env.PUBLIC_URL + "/crops/soybean.jpeg",
    link: "https://en.wikipedia.org/wiki/Soybean",
  },
  {
    name: "Bajra",
    img: process.env.PUBLIC_URL + "/crops/bajra.jpeg",
    link: "https://en.wikipedia.org/wiki/Pearl_millet",
  },
  {
    name: "Barley",
    img: process.env.PUBLIC_URL + "/crops/barley.jpeg",
    link: "https://en.wikipedia.org/wiki/Barley",
  },
];

export default function CropGallery() {
  return (
    <div className="gallery-page">
      <h2 className="gallery-title">🌾 Multi-Crop Image Gallery</h2>

      <div className="marquee-wrapper">
        <div className="marquee-track">
          {[...cropImages, ...cropImages].map((crop, index) => (
            <div className="crop-card" key={index}>
              <a href={crop.link} target="_blank" rel="noreferrer">
                <img src={crop.img} alt={crop.name} className="crop-img" />
              </a>
              <div className="crop-name">{crop.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
