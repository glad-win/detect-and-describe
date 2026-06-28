const IMAGES = [
  { src: "./penguin.jpg", alt: "Penguin" },
  { src: "./elephant.jpeg", alt: "Elephant" },
  { src: "./bear.jpg", alt: "Bear" },
  { src: "./bagel.webp", alt: "Bagel" },
  { src: "./burger.jpeg", alt: "Burger" },
  { src: "./orangeBanana.webp", alt: "Orange and Banana" },
  { src: "./tennis.jpg", alt: "Tennis" },
  { src: "./dog.jpg", alt: "Dog" },
  { src: "./apple.jpg", alt: "Apple" },
  { src: "./boat.jpg", alt: "Boat" },
  { src: "./schoolbus.png", alt: "School Bus" },
  { src: "./car.jpg", alt: "Car" },
];

import { useState } from "react";
import { LuChevronDown } from "react-icons/lu";

const SampleImages = ({ modelsReady, onSelect }) => {
  const [visible, setVisible] = useState(true);

  return (
    <div className="md:w-1/3">
      <h1
        onClick={() => setVisible((v) => !v)}
        className="flex items-center justify-between text-2xl font-bold cursor-pointer select-none">
        <span>
          <img src="./smiley.png" className="inline mr-2 size-7 mb-1" /> Try It!
        </span>
        <LuChevronDown className={`transition-transform duration-200 ${visible ? "" : "-rotate-90"}`} />
      </h1>
      <hr className="h-px my-2 bg-gray-200 border-0 dark:bg-gray-700" />
      {visible && (
        <>
          <p>Click on the images below to test the pre-trained deep learning models.</p>
          <div className="grid grid-cols-3 gap-2 mt-4">
            {IMAGES.map((image, index) => (
              <img
                key={index}
                src={image.src}
                alt={image.alt}
                className={`w-full h-24 object-cover rounded ${!modelsReady ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                onClick={() => modelsReady && onSelect(image.src)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default SampleImages;
