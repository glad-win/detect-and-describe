import React from "react";
import {
  LuCpu,
  LuUpload,
  LuScanLine,
  LuSparkles,
  LuMessageCircle,
  LuCheck,
} from "react-icons/lu";

const PipelineTimeline = ({
  modelsReady,
  loadingCoco,
  loadingMobileNet,
  imageURL,
  groqPrompt,
  groqResponse,
  isDetecting,
  isGroqLoading,
  chatHistory,
  isChatLoading,
}) => {
  const steps = [
    { label: "Models", icon: LuCpu, done: modelsReady, active: loadingCoco || loadingMobileNet },
    { label: "Upload", icon: LuUpload, done: !!imageURL, active: false },
    { label: "Detect", icon: LuScanLine, done: !!groqPrompt, active: isDetecting },
    { label: "Describe", icon: LuSparkles, done: !!groqResponse, active: isGroqLoading },
    { label: "Chat", icon: LuMessageCircle, done: chatHistory.length > 2, active: isChatLoading },
  ];

  return (
    <div className="flex items-start md:w-4/5 my-4 sticky top-0 bg-white py-2 z-10">
      {steps.map((step, i) => (
        <React.Fragment key={i}>
          <div className="flex flex-col items-center gap-1">
            <div className="relative">
              <div
                className={`w-7 h-7 rounded-full border flex items-center justify-center
                ${step.done
                  ? "bg-green-500 border-green-500 text-white"
                  : step.active
                    ? "border-yellow-400 text-yellow-500"
                    : "border-gray-300 text-gray-400"
                }`}>
                {step.active ? (
                  <div className="w-3 h-3 rounded-full border-2 border-yellow-300 border-t-yellow-500 animate-spin" />
                ) : (
                  <step.icon size={13} />
                )}
              </div>
              {step.done && (
                <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full flex items-center justify-center ring-1 ring-white text-white">
                  <LuCheck size={8} strokeWidth={3} />
                </div>
              )}
            </div>
            <span
              className={`text-[10px] font-mono text-center
              ${step.done ? "text-green-600" : step.active ? "text-yellow-500" : "text-gray-400"}`}>
              {step.label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className={`flex-1 h-px mt-3.5 ${step.done ? "bg-green-400" : "bg-gray-200"}`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default PipelineTimeline;
