
import React, { useRef } from 'react';
import { ImageFile } from '../../types';
import { fileToImageFile } from '../../utils/imageUtils';

interface ImagePanelProps {
  title: string;
  imageFile: ImageFile | null;
  onImageUpload: (imageFile: ImageFile | null) => void;
  isLoading?: boolean;
  children?: React.ReactNode;
}

const UploadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-gray-500 mb-2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
    </svg>
);


const ImagePanel: React.FC<ImagePanelProps> = ({ title, imageFile, onImageUpload, children }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        const imgFile = await fileToImageFile(file);
        onImageUpload(imgFile);
      } catch (error) {
        console.error("Error converting file:", error);
        alert("Tệp không hợp lệ. Vui lòng chọn một tệp ảnh.");
        onImageUpload(null);
      }
    }
  };

  const handlePanelClick = () => {
    fileInputRef.current?.click();
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const handleDrop = async (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file) {
       try {
        const imgFile = await fileToImageFile(file);
        onImageUpload(imgFile);
      } catch (error) {
        console.error("Error converting file:", error);
        alert("Tệp không hợp lệ. Vui lòng chọn một tệp ảnh.");
        onImageUpload(null);
      }
    }
  };

  return (
    <div className="bg-secondary rounded-xl shadow-lg p-4 flex flex-col h-full">
      <h3 className="text-lg font-bold text-center mb-4 text-gray-300">{title}</h3>
      <div className="flex-grow flex flex-col items-center justify-center relative">
        <div 
          className="w-full h-full min-h-[250px] md:min-h-[350px] aspect-square max-w-full bg-gray-900/50 rounded-lg border-2 border-dashed border-gray-600 flex items-center justify-center cursor-pointer hover:border-accent transition-colors duration-300"
          onClick={handlePanelClick}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept="image/*"
          />
          {imageFile ? (
            <img src={`data:${imageFile.mimeType};base64,${imageFile.base64}`} alt="Preview" className="max-w-full max-h-full object-contain rounded-md" />
          ) : (
            <div className="text-center text-gray-400">
                <UploadIcon />
                <p>Kéo & thả hoặc nhấn để tải ảnh lên</p>
            </div>
          )}
        </div>
      </div>
       {children && <div className="mt-4">{children}</div>}
    </div>
  );
};

export default ImagePanel;
