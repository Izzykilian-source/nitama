import { useState } from 'react';

const ImageDisplay = ({ src, alt, className }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isError, setIsError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-gray-200 ${className}`}>
      {/* Placeholder Loading (Skeleton) */}
      {!isLoaded && !isError && (
        <div className="absolute inset-0 bg-gray-300 animate-pulse" />
      )}
      
      <img
        src={src}
        alt={alt}
        className={`w-full h-full object-cover transition-all duration-700 ${
          isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
        }`}
        onLoad={() => setIsLoaded(true)}
        onError={() => setIsError(true)}
      />

      {/* Fallback jika gambar rusak */}
      {isError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-400 text-xs uppercase tracking-widest">
          Image Not Available
        </div>
      )}
    </div>
  );
};

export default ImageDisplay;