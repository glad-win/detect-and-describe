import { useState, useRef, useEffect } from "react";

export const useDetection = ({ cocoModel, mobileNetModel, onMobileNetPredictions, onReset }) => {
  const [imageURL, setImageURL] = useState(null);
  const [cocoPredictions, setCocoPredictions] = useState([]);
  const [mobileNetPredictions, setMobileNetPredictions] = useState([]);
  const [enhancedPredictions, setEnhancedPredictions] = useState([]);
  const [isDetecting, setIsDetecting] = useState(false);
  const imageRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const image = imageRef.current;
    if (!canvas || !image) return;

    const { width, height } = image.getBoundingClientRect();
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;

    // Scale canvas internal resolution by DPR so it stays sharp on retina displays.
    // COCO-SSD bbox coords are in CSS pixel space, so we scale the ctx to match.
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    if (cocoPredictions.length === 0) return;

    ctx.imageSmoothingEnabled = false;

    cocoPredictions.forEach((prediction) => {
      const x = Math.round(prediction.bbox[0]) + 0.5;
      const y = Math.round(prediction.bbox[1]) + 0.5;
      const w = Math.round(prediction.bbox[2]);
      const h = Math.round(prediction.bbox[3]);

      ctx.strokeStyle = "#22c55e";
      ctx.lineWidth = 1;
      ctx.strokeRect(x, y, w, h);

      const label = `${prediction.class} ${(prediction.score * 100).toFixed(0)}%`;
      ctx.font = "bold 12px ui-monospace, monospace";
      const textX = Math.round(x + 2);
      const textY = Math.round(y > 18 ? y - 5 : y + 13);
      ctx.fillStyle = "rgba(0,0,0,0.5)";
      ctx.fillText(label, textX + 1, textY + 1);
      ctx.fillStyle = "#22c55e";
      ctx.fillText(label, textX, textY);
    });
  }, [cocoPredictions]);

  const resetDetection = () => {
    setCocoPredictions([]);
    setMobileNetPredictions([]);
    setEnhancedPredictions([]);
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      resetDetection();
      onReset?.();
      setImageURL(URL.createObjectURL(file));
    }
  };

  const selectImage = (src) => {
    if (imageURL === src) return;
    resetDetection();
    onReset?.();
    setImageURL(src);
  };

  const handleImageLoad = async () => {
    setIsDetecting(true);
    const imageElement = imageRef.current;

    if (cocoModel) {
      const predictions = await cocoModel.detect(imageElement);
      setCocoPredictions(predictions);

      if (mobileNetModel && predictions.length > 0) {
        const scaleX = imageElement.naturalWidth / imageElement.width;
        const scaleY = imageElement.naturalHeight / imageElement.height;

        const enhanced = await Promise.all(
          predictions.map(async (prediction) => {
            const [x, y, w, h] = prediction.bbox;
            const crop = document.createElement("canvas");
            crop.width = Math.round(w * scaleX);
            crop.height = Math.round(h * scaleY);
            crop
              .getContext("2d")
              .drawImage(
                imageElement,
                x * scaleX,
                y * scaleY,
                w * scaleX,
                h * scaleY,
                0,
                0,
                crop.width,
                crop.height,
              );
            const detail = await mobileNetModel.classify(crop, 1);
            return { ...prediction, detail: detail[0] };
          }),
        );
        setEnhancedPredictions(enhanced);
      }
    }

    if (mobileNetModel) {
      const predictions = await mobileNetModel.classify(imageElement);
      setMobileNetPredictions(predictions);
      onMobileNetPredictions?.(predictions);
    }
    setIsDetecting(false);
  };

  return {
    imageURL,
    cocoPredictions,
    mobileNetPredictions,
    enhancedPredictions,
    isDetecting,
    imageRef,
    canvasRef,
    handleImageUpload,
    handleImageLoad,
    selectImage,
  };
};
