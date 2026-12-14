"use client";

import { useState } from "react";
import { Copy } from "lucide-react";
export default function CopyLinkBtn() {
  const [copied, setCopied] = useState(false);

  async function handleClick() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy link:", error);
    }
  }

  return (
    <button
      onClick={handleClick}
      className="px-4 py-2 border border-border cursor-pointer flex items-center gap-2 text-white transition-colors duration-300 hover:border-primary/50 focus-visible:border-primary/50"
    >
      <Copy size={14} />
      {copied ? "Copied!" : "Copy Link"}
    </button>
  );
}
