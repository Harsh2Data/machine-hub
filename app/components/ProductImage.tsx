"use client";

import Image from "next/image";
import { useState } from "react";

interface ProductImageProps {
  src: string;
  alt: string;
  icon?: string;
  className?: string;
}

export default function ProductImage({ src, alt, icon, className = "" }: ProductImageProps) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div className={`flex flex-col items-center justify-center gap-2 bg-slate-100 text-slate-400 ${className}`}>
        {icon && <span className="text-4xl opacity-40">{icon}</span>}
        <span className="text-xs font-medium">Image coming soon</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className="object-cover"
      onError={() => setErrored(true)}
    />
  );
}
