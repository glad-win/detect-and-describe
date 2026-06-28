const DetectionResults = ({
  imageURL,
  imageRef,
  canvasRef,
  handleImageLoad,
  isDetecting,
  cocoModel,
  cocoPredictions,
  enhancedPredictions,
}) => {
  if (!imageURL) return null;

  return (
    <div className="mt-4">
      <div className="relative inline-block leading-[0]">
        <img
          ref={imageRef}
          src={imageURL}
          alt="Uploaded"
          onLoad={handleImageLoad}
          className="rounded-lg max-h-[250px] max-w-[250px]"
        />
        <canvas ref={canvasRef} className="absolute top-0 left-0 pointer-events-none" />
      </div>
      <div>
        {cocoModel && (
          <div className="mt-2">
            {isDetecting ? (
              <div className="flex items-center gap-2 mb-1">
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-gray-200 border-t-gray-800" />
                <span className="text-md text-gray-800">Detecting...</span>
              </div>
            ) : (
              <h3 className="text-md font-bold mb-1">
                Found {cocoPredictions.length} object{cocoPredictions.length !== 1 ? "s" : ""}:
              </h3>
            )}
            {!isDetecting && (
              <p className="text-sm italic mb-2">Detection (COCO-SSD) → Classification (MobileNet)</p>
            )}
            {!isDetecting && cocoPredictions.length > 0 ? (
              <ol className="list-decimal pl-5">
                {cocoPredictions.map((prediction, index) => {
                  const enhanced = enhancedPredictions[index];
                  return (
                    <li key={index}>
                      <span className="font-bold">{prediction.class}</span>{" "}
                      ({(prediction.score * 100).toFixed(0)}%)
                      {enhanced && (
                        <span className="ml-2">
                          →{" "}
                          <span className="italic">{enhanced.detail.className}</span>{" "}
                          ({(enhanced.detail.probability * 100).toFixed(0)}%)
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            ) : (
              !isDetecting && <p>No objects detected.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DetectionResults;
