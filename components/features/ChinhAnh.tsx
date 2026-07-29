
import React, { useState, useCallback } from 'react';
import { ImageFile } from '../../types';
import { editImage } from '../../services/geminiService';
import { downloadImage } from '../../utils/imageUtils';
import ImagePanel from '../ui/ImagePanel';
import CookButton from '../ui/CookButton';
import LoadingSpinner from '../ui/LoadingSpinner';

const stylePresets = [
  { name: 'Sống động', prompt: 'make the image more vibrant, increase color saturation and contrast' },
  { name: 'Cổ điển', prompt: 'give the image a vintage, retro film look with faded colors and slight grain' },
  { name: 'Hoạt hình', prompt: 'turn the image into a cartoon or anime style illustration' },
  { name: 'Cyberpunk', prompt: 'transform the image with a cyberpunk aesthetic, neon lights, and a futuristic feel' },
  { name: 'Tranh sơn dầu', prompt: 'repaint the image in the style of an oil painting with visible brush strokes' },
];

const ChinhAnh: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<ImageFile | null>(null);
  const [editedImage, setEditedImage] = useState<ImageFile | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleCook = useCallback(async () => {
    if (!originalImage) {
      setError('Vui lòng tải ảnh gốc lên trước.');
      return;
    }
    if (!prompt.trim()) {
        setError('Vui lòng chọn một phong cách hoặc nhập yêu cầu chỉnh sửa.');
        return;
    }

    setIsLoading(true);
    setError('');
    setEditedImage(null);

    try {
      const resultBase64 = await editImage(prompt, originalImage);
      setEditedImage({
        base64: resultBase64,
        mimeType: 'image/png',
        name: originalImage.name
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Đã xảy ra lỗi không xác định.';
      setError(`Lỗi: ${errorMessage}`);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [originalImage, prompt]);

  const handlePresetClick = (presetPrompt: string) => {
    setPrompt(presetPrompt);
  };
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
      <div className="flex flex-col gap-6">
        <ImagePanel title="Ảnh gốc" imageFile={originalImage} onImageUpload={setOriginalImage} />
        <div>
          <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-2">Yêu cầu chỉnh sửa</label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ví dụ: thêm hiệu ứng tuyết rơi..."
            className="w-full bg-secondary border border-gray-600 rounded-md p-2 text-gray-200 focus:ring-accent focus:border-accent"
            rows={3}
          />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-300 mb-2">Hoặc chọn phong cách có sẵn</p>
          <div className="flex flex-wrap gap-2">
            {stylePresets.map(p => (
              <button
                key={p.name}
                onClick={() => handlePresetClick(p.prompt)}
                className={`px-3 py-1.5 text-sm rounded-full transition-colors ${prompt === p.prompt ? 'bg-accent text-white' : 'bg-gray-700 hover:bg-gray-600'}`}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
        <CookButton isLoading={isLoading} onClick={handleCook} disabled={!originalImage}>
          Cook
        </CookButton>
      </div>

      <div className="bg-secondary rounded-xl shadow-lg p-4 flex flex-col items-center justify-center min-h-[400px]">
        <h3 className="text-lg font-bold text-center mb-4 text-gray-300">Kết quả</h3>
        <div className="flex-grow w-full flex flex-col items-center justify-center">
            {isLoading && <LoadingSpinner />}
            {error && !isLoading && <p className="text-red-400 text-center">{error}</p>}
            {!isLoading && !error && editedImage && (
                <div className="w-full flex flex-col items-center gap-4">
                    <img src={`data:${editedImage.mimeType};base64,${editedImage.base64}`} alt="Edited result" className="max-w-full max-h-[50vh] object-contain rounded-md" />
                    <button onClick={() => downloadImage(editedImage.base64, editedImage.mimeType, editedImage.name)} className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors">
                        Tải về
                    </button>
                </div>
            )}
             {!isLoading && !error && !editedImage && <p className="text-gray-500">Kết quả chỉnh sửa sẽ xuất hiện ở đây</p>}
        </div>
      </div>
    </div>
  );
};

export default ChinhAnh;
