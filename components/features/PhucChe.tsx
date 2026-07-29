
import React, { useState, useCallback } from 'react';
import { ImageFile } from '../../types';
import { restoreImage } from '../../services/geminiService';
import { downloadImage } from '../../utils/imageUtils';
import ImagePanel from '../ui/ImagePanel';
import CookButton from '../ui/CookButton';
import LoadingSpinner from '../ui/LoadingSpinner';

const PhucChe: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<ImageFile | null>(null);
  const [restoredImage, setRestoredImage] = useState<ImageFile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleCook = useCallback(async () => {
    if (!originalImage) {
      setError('Vui lòng tải ảnh cần phục hồi lên trước.');
      return;
    }

    setIsLoading(true);
    setError('');
    setRestoredImage(null);

    try {
      const resultBase64 = await restoreImage(originalImage);
      setRestoredImage({
        base64: resultBase64,
        mimeType: 'image/png',
        name: `phuc-che-${originalImage.name}`
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Đã xảy ra lỗi không xác định.';
      setError(`Lỗi: ${errorMessage}`);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [originalImage]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
      <div className="flex flex-col gap-6">
        <div className="bg-yellow-900/20 border border-yellow-700/50 p-4 rounded-lg">
            <h4 className="text-yellow-500 font-semibold mb-2">Tính năng Phục Chế Ảnh</h4>
            <p className="text-sm text-yellow-200/70">
                Chuyên dùng cho ảnh cũ, ảnh mờ, ảnh bị xước hoặc vỡ nét. AI sẽ tái tạo chi tiết và làm rõ ảnh.
            </p>
        </div>
        <ImagePanel title="Tải lên ảnh cũ / ảnh mờ" imageFile={originalImage} onImageUpload={setOriginalImage} />
        
        <CookButton isLoading={isLoading} onClick={handleCook} disabled={!originalImage}>
          Phục hồi ảnh
        </CookButton>
      </div>

      <div className="bg-secondary rounded-xl shadow-lg p-4 flex flex-col items-center justify-center min-h-[400px]">
        <h3 className="text-lg font-bold text-center mb-4 text-gray-300">Kết quả phục chế</h3>
        <div className="flex-grow w-full flex flex-col items-center justify-center">
            {isLoading && <LoadingSpinner />}
            {error && !isLoading && <p className="text-red-400 text-center">{error}</p>}
            {!isLoading && !error && restoredImage && (
                <div className="w-full flex flex-col items-center gap-4">
                    <img src={`data:${restoredImage.mimeType};base64,${restoredImage.base64}`} alt="Restored result" className="max-w-full max-h-[50vh] object-contain rounded-md border border-yellow-500/30 shadow-[0_0_15px_rgba(234,179,8,0.2)]" />
                    <button onClick={() => downloadImage(restoredImage.base64, restoredImage.mimeType, restoredImage.name)} className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors flex items-center shadow-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M12 12.75l4.5-4.5m-4.5 4.5l-4.5-4.5M12 12.75V3" />
                        </svg>
                        Tải về
                    </button>
                </div>
            )}
             {!isLoading && !error && !restoredImage && <p className="text-gray-500">Ảnh sau khi phục hồi sẽ xuất hiện ở đây</p>}
        </div>
      </div>
    </div>
  );
};

export default PhucChe;
