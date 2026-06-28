import { useState, useEffect } from "react";
import * as tf from "@tensorflow/tfjs";
import * as cocoSsd from "@tensorflow-models/coco-ssd";
import * as mobilenet from "@tensorflow-models/mobilenet";

export const useModels = () => {
  const [cocoModel, setCocoModel] = useState(null);
  const [mobileNetModel, setMobileNetModel] = useState(null);
  const [cocoModelLoadTime, setCocoModelLoadTime] = useState(null);
  const [mobileNetModelLoadTime, setMobileNetModelLoadTime] = useState(null);
  const [isCocoOnline, setIsCocoOnline] = useState(false);
  const [isMobileNetOnline, setIsMobileNetOnline] = useState(false);
  const [loadingCoco, setLoadingCoco] = useState(false);
  const [loadingMobileNet, setLoadingMobileNet] = useState(false);
  const [errorCoco, setErrorCoco] = useState(null);
  const [errorMobileNet, setErrorMobileNet] = useState(null);

  useEffect(() => {
    const loadCocoModel = async () => {
      setLoadingCoco(true);
      try {
        const start = performance.now();
        const model = await cocoSsd.load();
        setCocoModel(model);
        setCocoModelLoadTime((performance.now() - start).toFixed(2));
        setIsCocoOnline(true);
        setErrorCoco(null);
      } catch {
        setIsCocoOnline(false);
        setErrorCoco("Failed to load COCO-SSD model.");
      } finally {
        setLoadingCoco(false);
      }
    };

    const loadMobileNetModel = async () => {
      setLoadingMobileNet(true);
      try {
        const start = performance.now();
        const model = await mobilenet.load();
        setMobileNetModel(model);
        setMobileNetModelLoadTime((performance.now() - start).toFixed(2));
        setIsMobileNetOnline(true);
        setErrorMobileNet(null);
      } catch {
        setIsMobileNetOnline(false);
        setErrorMobileNet("Failed to load MobileNet model.");
      } finally {
        setLoadingMobileNet(false);
      }
    };

    loadCocoModel();
    loadMobileNetModel();
  }, []);

  return {
    cocoModel,
    mobileNetModel,
    cocoModelLoadTime,
    mobileNetModelLoadTime,
    isCocoOnline,
    isMobileNetOnline,
    loadingCoco,
    loadingMobileNet,
    errorCoco,
    errorMobileNet,
    modelsReady: isCocoOnline && isMobileNetOnline,
  };
};
