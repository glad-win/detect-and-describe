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

const SampleImages = ({ modelsReady, onSelect }) => {
  return (
    <div className="md:w-1/3">
      <h1 className="text-2xl font-bold">
        <img src="./smiley.png" className="inline mr-2 size-7 mb-1" /> Try It!
      </h1>
      <hr className="h-px my-2 bg-gray-200 border-0 dark:bg-gray-700" />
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
    </div>
  );
};

export default SampleImages;
