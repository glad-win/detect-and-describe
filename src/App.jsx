import { useModels } from "./hooks/useModels";
import { useDetection } from "./hooks/useDetection";
import { useChat } from "./hooks/useChat";
import PipelineTimeline from "./components/PipelineTimeline";
import DetectionResults from "./components/DetectionResults";
import ChatSection from "./components/ChatSection";
import SampleImages from "./components/SampleImages";

const App = () => {
  const {
    cocoModel,
    mobileNetModel,
    isCocoOnline,
    isMobileNetOnline,
    loadingCoco,
    loadingMobileNet,
    errorCoco,
    errorMobileNet,
    cocoModelLoadTime,
    mobileNetModelLoadTime,
    modelsReady,
  } = useModels();

  const chat = useChat();

  const detection = useDetection({
    cocoModel,
    mobileNetModel,
    onMobileNetPredictions: chat.sendInitial,
    onReset: chat.reset,
  });

  const statusMessage =
    loadingCoco || loadingMobileNet
      ? "Loading..."
      : isCocoOnline && isMobileNetOnline
        ? "Both models are online"
        : isCocoOnline
          ? "COCO-SSD is online"
          : isMobileNetOnline
            ? "MobileNet is online"
            : "Both models are offline";

  const statusColorClass =
    loadingCoco || loadingMobileNet
      ? "text-yellow-500"
      : isCocoOnline || isMobileNetOnline
        ? "text-green-500"
        : "text-red-500";

  return (
    <div className="flex flex-col py-10 px-6 md:flex-row md:px-20">
      <div className="md:w-2/3 pb-10">
        <h1 className="flex items-center text-2xl font-bold pr-7">
          <img src="./logo.png" className="inline mr-3 size-7 mb-1" /> Object Detection
        </h1>
        <hr className="h-px md:w-4/5 my-2 bg-gray-200 border-0 dark:bg-gray-700" />
        <PipelineTimeline
          modelsReady={modelsReady}
          loadingCoco={loadingCoco}
          loadingMobileNet={loadingMobileNet}
          imageURL={detection.imageURL}
          groqPrompt={chat.groqPrompt}
          groqResponse={chat.groqResponse}
          isDetecting={detection.isDetecting}
          isGroqLoading={chat.isGroqLoading}
          chatHistory={chat.chatHistory}
          isChatLoading={chat.isChatLoading}
        />
        <div>
          <div className="flex items-center">
            <span className={`${statusColorClass} font-semibold`}>{statusMessage}</span>
            <span className="relative flex h-3 w-3 ml-2">
              <span
                className={
                  isCocoOnline || isMobileNetOnline
                    ? "animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"
                    : "hidden"
                }
              />
              <span
                className={
                  isCocoOnline || isMobileNetOnline
                    ? "relative inline-flex rounded-full h-3 w-3 bg-green-500"
                    : "hidden"
                }
              />
            </span>
          </div>
          {loadingCoco ? (
            <p>Loading COCO-SSD model...</p>
          ) : errorCoco ? (
            <p>{errorCoco}</p>
          ) : (
            isCocoOnline && (
              <p>COCO-SSD Model loaded in {(cocoModelLoadTime / 1000).toFixed(2)} seconds.</p>
            )
          )}
          {loadingMobileNet ? (
            <p>Loading MobileNet model...</p>
          ) : errorMobileNet ? (
            <p>{errorMobileNet}</p>
          ) : (
            isMobileNetOnline && (
              <p>MobileNet Model loaded in {(mobileNetModelLoadTime / 1000).toFixed(2)} seconds.</p>
            )
          )}
          <h1 className="text-lg mt-4 font-semibold">Get started by uploading an image.</h1>
          <p className="mb-4">This application will detect the objects in the image.</p>
          <input
            id="file-input"
            type="file"
            accept="image/*"
            onChange={detection.handleImageUpload}
            disabled={!modelsReady}
            className={!modelsReady ? "opacity-50 cursor-not-allowed" : ""}
          />
        </div>
        <DetectionResults
          imageURL={detection.imageURL}
          imageRef={detection.imageRef}
          canvasRef={detection.canvasRef}
          handleImageLoad={detection.handleImageLoad}
          isDetecting={detection.isDetecting}
          cocoModel={cocoModel}
          cocoPredictions={detection.cocoPredictions}
          enhancedPredictions={detection.enhancedPredictions}
        />
        <ChatSection
          groqPrompt={chat.groqPrompt}
          groqResponse={chat.groqResponse}
          chatHistory={chat.chatHistory}
          chatInput={chat.chatInput}
          setChatInput={chat.setChatInput}
          isChatLoading={chat.isChatLoading}
          followUpCount={chat.followUpCount}
          sendFollowUp={chat.sendFollowUp}
          textareaRef={chat.textareaRef}
        />
      </div>
      <SampleImages modelsReady={modelsReady} onSelect={detection.selectImage} />
    </div>
  );
};

export default App;
