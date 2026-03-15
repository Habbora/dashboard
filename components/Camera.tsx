'use client';

import React, { useRef, useState, useCallback } from 'react';
import Webcam from 'react-webcam';

interface CameraProps {
  onCapture: (imageSrc: string) => void;
}

export default function Camera({ onCapture }: CameraProps) {
  const webcamRef = useRef<Webcam>(null);
  const [imgSrc, setImgSrc] = useState<string | null>(null);

  const capture = useCallback(() => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      if (imageSrc) {
        setImgSrc(imageSrc);
        onCapture(imageSrc);
      }
    }
  }, [webcamRef, onCapture]);

  const retake = () => {
    setImgSrc(null);
    onCapture('');
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {imgSrc ? (
        <img src={imgSrc} alt="Captured" className="rounded-lg border border-gray-300" />
      ) : (
        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          className="rounded-lg border border-gray-300 w-full max-w-md"
        />
      )}
      
      <div className="flex gap-2">
        {imgSrc ? (
          <button
            onClick={retake}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
            type="button"
          >
            Tirar outra foto
          </button>
        ) : (
          <button
            onClick={capture}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            type="button"
          >
            Capturar Foto
          </button>
        )}
      </div>
    </div>
  );
}
