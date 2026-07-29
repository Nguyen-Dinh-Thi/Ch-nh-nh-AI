
import React, { useState, useCallback, useEffect } from 'react';
import { ImageFile } from '../../types';
import { swapFaces } from '../../services/geminiService';
import { downloadImage } from '../../utils/imageUtils';
import ImagePanel from '../ui/ImagePanel';
import CookButton from '../ui/CookButton';

const GhepMat: React.FC = () => {
  const [baseImage, setBaseImage] = useState<ImageFile | null>(null); // Ảnh phong cách (Target)
  const [faceImage, setFaceImage] = useState<ImageFile | null>(null); // Ảnh người mẫu (Source)
  const [description, setDescription] = useState<string>('');
  const [resultImage, setResultImage] = useState<ImageFile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [error, setError] = useState<string>('');

  const handleCook = useCallback(async () => {
    if (!baseImage || !faceImage) {
      setError('Vui lòng tải lên cả hai ảnh.');
      return;
    }

    setIsLoading(true);
    setProgress(0);
    setError('');
    setResultImage(null);

    // Simulate progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) return 95;
        // Random increment between 2 and 8
        return prev + Math.floor(Math.random() * 6) + 2;
      });
    }, 500);

    try {
      const resultBase64 = await swapFaces(baseImage, faceImage, description);
      clearInterval(interval);
      setProgress(100);
      
      // Small delay to show 100% before showing image
      setTimeout(() => {
        setResultImage({
          base64: resultBase64,
          mimeType: 'image/png',
          name: `ghep-mat-${Date.now()}.png`
        });
        setIsLoading(false);
      }, 500);
      
    } catch (err) {
      clearInterval(interval);
      setIsLoading(false);
      const errorMessage = err instanceof Error ? err.message : 'Đã xảy ra lỗi không xác định.';
      setError(`Lỗi: ${errorMessage}`);
      console.error(err);
    }
  }, [baseImage, faceImage, description]);

  return (
    <div className="flex flex-col gap-8 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <ImagePanel title="Thêm phong cách (Ảnh nền)" imageFile={baseImage} onImageUpload={setBaseImage} />
        <ImagePanel title="Thêm ảnh người mẫu (Ảnh mặt)" imageFile={faceImage} onImageUpload={setFaceImage} />
      </div>

      <div className="w-full max-w-3xl mx-auto flex flex-col gap-4">
        <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">Mô tả thêm (Tùy chọn)</label>
            <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ví dụ: Làm cho khuôn mặt cười tươi hơn, thay đổi ánh sáng thành buổi chiều tà..."
                className="w-full bg-secondary border border-gray-600 rounded-md p-3 text-gray-200 focus:ring-accent focus:border-accent"
                rows={2}
            />
        </div>
        
        <CookButton isLoading={isLoading} onClick={handleCook} disabled={!baseImage || !faceImage}>
          Cook
        </CookButton>
      </div>

      <div className="bg-secondary rounded-xl shadow-lg p-4 flex flex-col items-center justify-center min-h-[400px]">
        <h3 className="text-lg font-bold text-center mb-4 text-gray-300">Kết quả</h3>
        <div className="flex-grow w-full flex flex-col items-center justify-center">
          {isLoading && (
             <div className="w-full max-w-md px-4">
                <div className="mb-2 flex justify-between text-sm font-medium text-gray-300">
                  <span>Đang xử lý...</span>
                  <span>{progress}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-4">
                  <div 
                    className="bg-accent h-4 rounded-full transition-all duration-300 ease-out" 
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <p className="text-center text-gray-500 text-xs mt-2 animate-pulse">Đang ghép mặt và cân chỉnh ánh sáng...</p>
             </div>
          )}
          
          {error && !isLoading && <p className="text-red-400 text-center">{error}</p>}
          
          {!isLoading && !error && resultImage && (
            <div className="w-full flex flex-col items-center gap-4 animate-fade-in">
              <img src={`data:${resultImage.mimeType};base64,${resultImage.base64}`} alt="Result" className="max-w-full max-h-[50vh] object-contain rounded-md shadow-lg border border-gray-700" />
              <button onClick={() => downloadImage(resultImage.base64, resultImage.mimeType, resultImage.name)} className="bg-green-600 text-white px-6 py-2.5 rounded-md hover:bg-green-700 transition-colors font-medium flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M12 12.75l4.5-4.5m-4.5 4.5l-4.5-4.5M12 12.75V3" />
                </svg>
                Tải về
              </button>
            </div>
          )}
          
          {!isLoading && !error && !resultImage && <p className="text-gray-500">Kết quả ghép mặt sẽ xuất hiện ở đây</p>}
        </div>
      </div>
    </div>
  );
};

export default GhepMat;
