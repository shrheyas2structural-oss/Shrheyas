import React from "react";

export function BrandMark({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="32" height="32" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 14H34" stroke="currentColor" strokeWidth="1.5" />
      <path d="M14 14V34" stroke="currentColor" strokeWidth="1.5" />
      <path d="M14 24H34" stroke="currentColor" strokeWidth="1.5" />
      <rect x="6" y="6" width="4" height="4" fill="#B58D5D" />
    </svg>
  );
}

export function ArrowUpRightIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 17L17 7M17 7H9M17 7V15" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

export function ArrowRightIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 12H20M20 12L14 6M20 12L14 18" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

export function ArrowLeftIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 12H4M4 12L10 6M4 12L10 18" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

export function PlusIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 5V19M5 12H19" strokeLinecap="square" />
    </svg>
  );
}

export function CheckIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12.5L9.5 17L19 7" strokeLinecap="square" />
    </svg>
  );
}
