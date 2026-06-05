import { useState } from "react";
import { PLACEHOLDER_IMAGE } from "@/data/portfolio";

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  "data-testid"?: string;
}

export default function SmartImage({ src, alt, className, "data-testid": testId }: SmartImageProps) {
  const [errored, setErrored] = useState(false);

  return (
    <img
      src={errored ? PLACEHOLDER_IMAGE : src}
      alt={alt}
      className={className}
      onError={() => setErrored(true)}
      loading="lazy"
      data-testid={testId}
    />
  );
}
