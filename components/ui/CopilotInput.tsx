"use client";

import React from "react";
import { SparklesIcon, PaperAirplaneIcon } from "@heroicons/react/24/outline";

interface CopilotInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: () => void;
  onKeyPress: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  isLoading?: boolean;
}

// Sample relevant prompts about Marwan
const samplePrompts = [
  "Which games has Marwan made?",
  "What is PC1?",
  "What did he program on Detective Rivers?",
  "How can I contact Marwan?",
];

const CopilotInput: React.FC<CopilotInputProps> = ({
    value,
    onChange,
    onSubmit,
    onKeyPress,
    isLoading = false,
}) => {
  const inputIsEmpty = value.trim() === "";
  const isSendDisabled = inputIsEmpty || isLoading;

  const handleSparkleClick = () => {
    if (isLoading) {
      return;
    }
    // Select a random prompt
    const randomIndex = Math.floor(Math.random() * samplePrompts.length);
    const randomPrompt = samplePrompts[randomIndex];

    // Create a synthetic event to pass to the onChange handler
    // This mimics a user typing into the input field
    const syntheticEvent = {
      target: {
        value: randomPrompt
      }
    } as React.ChangeEvent<HTMLInputElement>; // Type assertion

    onChange(syntheticEvent); // Update the input field in the parent component
  };

  return (
    <div
      className="flex w-full items-center gap-2 rounded-lg bg-tint py-1.5 pl-4 pr-1.5 ring-1 ring-cream/40 focus-within:ring-2 focus-within:ring-cream"
      aria-busy={isLoading}
    >
      {/* Input Field */}
      <input
        type="text"
        value={value}
        onChange={onChange}
        onKeyPress={onKeyPress}
        placeholder="Ask a question"
        className="min-w-0 flex-1 bg-transparent py-1.5 text-base placeholder:text-cream-mute focus:outline-none"
        aria-label="Chat input"
        disabled={isLoading}
      />

      {/* Sparkles suggestion button */}
      <button
        onClick={handleSparkleClick}
        className="flex-shrink-0 rounded-md p-2 transition-colors hover:bg-tint"
        aria-label="Suggest a prompt"
        disabled={isLoading}
      >
        <SparklesIcon className="h-5 w-5" />
      </button>

      {/* Submit Button */}
      <button
        onClick={onSubmit}
        disabled={isSendDisabled}
        className="flex shrink-0 items-center justify-center rounded-md bg-butter p-2.5 text-page transition-opacity disabled:opacity-40"
        aria-label="Send message"
      >
        {isLoading ? (
          <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-page/60 border-t-transparent" />
        ) : (
          <PaperAirplaneIcon className="h-5 w-5" />
        )}
      </button>
    </div>
  );
};

export default React.memo(CopilotInput);
