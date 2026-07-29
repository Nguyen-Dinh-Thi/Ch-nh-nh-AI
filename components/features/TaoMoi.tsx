
import React, { useState, useCallback } from 'react';
import { generateImage } from '../../services/geminiService';
import { downloadImage } from '../../utils/imageUtils';
import CookButton from '../ui/CookButton';
import LoadingSpinner from '../ui/LoadingSpinner';
import { ImageFile } from '../../types';

const TaoMoi: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [generatedImage, setGeneratedImage] = useState<ImageFile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleCook = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Vui lòng nhập prompt để tạo ảnh.');
      return;
    }

    setIsLoading(true);
    setError('');
    setGeneratedImage(null);

    try {
      const resultBase64 = await generateImage(prompt);
      setGeneratedImage({
        base64: resultBase64,
        mimeType: 'image/png',
        name: `${prompt.slice(0, 20)}.png`
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Đã xảy ra lỗi không xác định.';
      setError(`Lỗi: ${errorMessage}`);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [prompt]);

  return (
    <div className="flex flex-col gap-8 animate-fade-in max-w-4xl mx-auto">
      <div className="flex flex-col gap-4">
        <label htmlFor="prompt-new" className="block text-lg font-medium text-gray-300">
          Nhập prompt để tạo ảnh
        </label>
        <textarea
          id="prompt-new"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ví dụ: một chú mèo phi hành gia đang lướt ván trong không gian, phong cách nghệ thuật số..."
          className="w-full bg-secondary border border-gray-600 rounded-md p-3 text-gray-200 focus:ring-accent focus:border-accent text-base"
          rows={5}
        />
        <div className="w-full max-w-sm mx-auto">
            <CookButton isLoading={isLoading} onClick={handleCook} disabled={!prompt.trim()}>
            Tạo ảnh
            </CookButton>
        </div>
      </div>

      <div className="bg-secondary rounded-xl shadow-lg p-4 flex flex-col items-center justify-center min-h-[400px]">
        <h3 className="text-lg font-bold text-center mb-4 text-gray-300">Kết quả</h3>
        <div className="flex-grow w-full flex flex-col items-center justify-center">
          {isLoading && <LoadingSpinner />}
          {error && !isLoading && <p className="text-red-400 text-center">{error}</p>}
          {!isLoading && !error && generatedImage && (
            <div className="w-full flex flex-col items-center gap-4">
              <img src={`data:${generatedImage.mimeType};base64,${generatedImage.base64}`} alt="Generated result" className="max-w-full max-h-[60vh] object-contain rounded-md" />
              <button onClick={() => downloadImage(generatedImage.base64, generatedImage.mimeType, generatedImage.name)} className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors">
                Tải về
              </button>
            </div>
          )}
          {!isLoading && !error && !generatedImage && <p className="text-gray-500">Ảnh bạn tạo sẽ xuất hiện ở đây</p>}
        </div>
      </div>
    </div>
  );
};

export default TaoMoi;
