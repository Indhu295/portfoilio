"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { useContent } from "@/context/content-context";
import { testImgBBKey } from "@/lib/api-service";

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  helperText?: string;
  aspectRatio?: "square" | "video" | "banner" | "landscape";
  presetImages?: string[];
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  value,
  onChange,
  label = "Upload Image",
  helperText,
  aspectRatio = "video",
  presetImages = [
    "/projects/project-1.png",
    "/projects/project-2.png",
    "/projects/project-3.png",
    "/hero-bg.svg",
    "/logo.png",
  ],
}) => {
  const { content, uploadImage } = useContent();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const hasImgBB = Boolean(content.apiConfig.imgbbApiKey?.trim());

  const handleFile = async (file: File) => {
    if (!file) return;
    setIsUploading(true);
    setUploadStatus(hasImgBB ? "Uploading to ImgBB Cloud..." : "Processing image preview...");

    try {
      const result = await uploadImage(file);
      if (result.success && result.url) {
        onChange(result.url);
        setUploadStatus(hasImgBB ? "✓ Uploaded to ImgBB!" : "✓ Image ready (Base64/Local)");
      } else {
        setUploadStatus(`Error: ${result.error || "Upload failed"}`);
      }
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Upload error";
      setUploadStatus(`Error: ${msg}`);
    } finally {
      setIsUploading(false);
      setTimeout(() => setUploadStatus(null), 4000);
    }
  };

  const onFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const aspectClass =
    aspectRatio === "square"
      ? "h-28 w-28"
      : aspectRatio === "banner"
      ? "h-40 w-full"
      : "h-48 w-full";

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-gray-200">{label}</label>
        <span
          className={`text-xs px-2 py-0.5 rounded-full border ${
            hasImgBB
              ? "bg-emerald-950/60 border-emerald-500/50 text-emerald-300"
              : "bg-purple-950/60 border-purple-500/50 text-purple-300"
          }`}
        >
          {hasImgBB ? "⚡ ImgBB Cloud Ready" : "📦 Local / Base64 Mode"}
        </span>
      </div>

      {/* Image Preview & Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative group cursor-pointer overflow-hidden rounded-xl border-2 border-dashed transition-all duration-200 flex flex-col items-center justify-center p-3 ${
          isDragOver
            ? "border-purple-400 bg-purple-950/30 scale-[1.01]"
            : "border-[#7042f88b] bg-[#030014]/80 hover:border-purple-400/80"
        } ${aspectClass}`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={onFileInputChange}
        />

        {value ? (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value}
              alt="Preview"
              className="max-h-full max-w-full object-contain rounded-lg shadow-md"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center rounded-lg text-xs text-white font-medium gap-1">
              <span>Click or Drop to replace image</span>
              <span className="text-purple-300">Supports PNG, JPG, WebP, SVG</span>
            </div>
          </div>
        ) : (
          <div className="text-center p-4 text-gray-400">
            <svg
              className="mx-auto h-8 w-8 text-purple-400 mb-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <p className="text-xs font-semibold text-gray-200">Click to choose an image or drag & drop</p>
            <p className="text-[11px] text-gray-400 mt-1">PNG, JPG, WebP, GIF, or SVG</p>
          </div>
        )}

        {isUploading && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center gap-2">
            <div className="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-xs text-purple-200 font-medium">{uploadStatus || "Uploading..."}</span>
          </div>
        )}
      </div>

      {uploadStatus && !isUploading && (
        <p className="text-xs text-purple-300 font-medium">{uploadStatus}</p>
      )}

      {/* Manual URL Input */}
      <div className="space-y-1">
        <div className="flex gap-2">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Or paste direct image URL (https://... or /projects/...)"
            className="w-full bg-[#030014] border border-[#7042f88b] rounded-lg px-3 py-2 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-400"
          />
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="px-2.5 py-1 text-xs text-red-400 hover:text-red-300 bg-red-950/40 border border-red-800/60 rounded-lg"
            >
              Clear
            </button>
          )}
        </div>
        {helperText && <p className="text-[11px] text-gray-400">{helperText}</p>}
      </div>

      {/* Quick preset selector */}
      {presetImages.length > 0 && (
        <div className="pt-1">
          <span className="text-[11px] text-gray-400 block mb-1.5">Preset / existing images:</span>
          <div className="flex flex-wrap gap-1.5">
            {presetImages.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => onChange(preset)}
                className={`text-[10px] px-2 py-1 rounded border transition-all ${
                  value === preset
                    ? "bg-purple-600 text-white border-purple-400"
                    : "bg-[#030014] text-gray-300 border-[#7042f844] hover:border-purple-400 hover:text-white"
                }`}
              >
                {preset.split("/").pop()}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
