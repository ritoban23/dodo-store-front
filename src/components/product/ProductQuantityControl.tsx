"use client";

import { useRef } from "react";

interface QuantityControlProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

export function ProductQuantityControl({
  quantity,
  onIncrement,
  onDecrement,
}: QuantityControlProps) {
  const decrementRef = useRef<HTMLButtonElement>(null);
  const incrementRef = useRef<HTMLButtonElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent, type: 'increment' | 'decrement') => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      onIncrement();
      incrementRef.current?.focus();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      onDecrement();
      decrementRef.current?.focus();
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLButtonElement>) => {
    // Blur the button after click to remove the focus ring from mouse clicks
    (e.currentTarget as HTMLButtonElement).blur();
  };

  return (
    <div 
      className="p-[6px] py-[7px] rounded-lg border border-border-tertiary gap-4 flex justify-center w-fit items-center"
      role="group"
      aria-label="Quantity control"
    >
      <button
        ref={decrementRef}
        onClick={onDecrement}
        onMouseDown={handleMouseDown}
        onKeyDown={(e) => handleKeyDown(e, 'decrement')}
        className="bg-button-secondary-bg hover:bg-button-secondary-bg-hover rounded-md aspect-square h-[24px] flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
        aria-label="Decrease quantity"
        type="button"
      >
        −
      </button>
      <p 
        className="text-sm min-w-[20px] text-center font-medium" 
        role="status"
        aria-live="polite"
        aria-label={`Quantity: ${quantity}`}
      >
        {quantity}
      </p>
      <button
        ref={incrementRef}
        onClick={onIncrement}
        onMouseDown={handleMouseDown}
        onKeyDown={(e) => handleKeyDown(e, 'increment')}
        className="bg-button-secondary-bg hover:bg-button-secondary-bg-hover rounded-md aspect-square h-[24px] flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
        aria-label="Increase quantity"
        type="button"
      >
        +
      </button>
    </div>
  );
} 