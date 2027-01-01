import React from "react";
import type { SocialLink } from "@/lib/categories";

export function WhatsAppIcon({
  className = "w-5 h-5",
  bubbleColor = "#25D366",
  glyphColor = "#FFFFFF",
}: {
  className?: string;
  bubbleColor?: string;
  glyphColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="16" cy="16" r="15" fill={bubbleColor} />
      <path
        fill={glyphColor}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.05 7.2c-4.82 0-8.74 3.91-8.74 8.72 0 1.54.4 3.04 1.17 4.36L7.2 24.8l4.64-1.22a8.76 8.76 0 0 0 4.21 1.07h.01c4.81 0 8.73-3.91 8.73-8.73 0-2.33-.91-4.52-2.56-6.17a8.68 8.68 0 0 0-6.18-2.55Zm0 15.97h-.01a7.25 7.25 0 0 1-3.7-1.01l-.26-.16-2.75.72.73-2.68-.17-.28a7.22 7.22 0 0 1-1.11-3.84c0-4 3.26-7.25 7.27-7.25 1.94 0 3.76.76 5.14 2.13a7.2 7.2 0 0 1 2.12 5.13c0 4-3.26 7.24-7.26 7.24Zm3.98-5.43c-.22-.11-1.29-.64-1.49-.71-.2-.07-.34-.11-.49.11-.14.22-.56.71-.69.85-.13.15-.25.16-.47.05-.22-.11-.92-.34-1.75-1.08-.65-.58-1.09-1.29-1.21-1.51-.13-.22-.01-.34.1-.45.1-.1.22-.25.33-.38.11-.13.14-.22.22-.36.07-.15.03-.27-.02-.38-.06-.11-.49-1.18-.67-1.62-.18-.42-.36-.37-.49-.37h-.42c-.14 0-.38.05-.58.27-.2.22-.76.75-.76 1.82s.78 2.11.89 2.25c.11.15 1.54 2.35 3.72 3.29.52.23.92.36 1.24.46.52.17 1 .14 1.37.09.42-.06 1.29-.53 1.47-1.04.18-.51.18-.94.13-1.04-.06-.09-.2-.14-.42-.25Z"
      />
    </svg>
  );
}

export function SocialIcon({
  id,
  className = "w-4 h-4",
}: {
  id: SocialLink["id"];
  className?: string;
}) {
  switch (id) {
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" ry="5.5" />
          <circle cx="12" cy="12" r="4.25" />
          <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "tiktok":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.34 0 .66.06.96.16V8.97a6.34 6.34 0 0 0-.96-.08A6.33 6.33 0 0 0 3.16 15.2a6.33 6.33 0 0 0 6.33 6.33 6.33 6.33 0 0 0 6.33-6.33V8.76a8.26 8.26 0 0 0 4.78 1.52V6.84a4.8 4.8 0 0 1-1.01-.15Z" />
        </svg>
      );
  }
}
