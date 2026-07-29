
import React, { useState, useCallback } from 'react';
import { ImageFile } from '../../types';
import { travelOnline } from '../../services/geminiService';
import { downloadImage } from '../../utils/imageUtils';
import ImagePanel from '../ui/ImagePanel';
import CookButton from '../ui/CookButton';
import LoadingSpinner from '../ui/LoadingSpinner';

const destinations = [
  "Paris, Pháp (Tháp Eiffel)",
  "Tokyo, Nhật Bản (Giao lộ Shibuya)",
  "New York, Mỹ (Quảng trường Thời Đại)",
  "Maldives (Bãi biển thiên đường)",
  "Santorini, Hy Lạp",
  "Kim Tự Tháp Giza, Ai Cập",
  "Vịnh Hạ Long, Việt Nam",
  "Thụy Sĩ (Núi Alps)",
  "Khác (Nhập tay)"
];

const DuLich: React.FC = () => {
  const [modelImage, setModelImage] = useState<ImageFile | null>(null);
  const [selectedDestination, setSelectedDestination] = useState<string>(destinations[0]);
  const [customDestination, setCustomDestination] = useState<string>('');
  const [resultImage, setResultImage] = useState<ImageFile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleCook = useCallback(async () => {
    if (!modelImage) {
      setError('Vui lòng tải ảnh người mẫu lên.');
      return;
    }

    const finalDestination = selectedDestination === "Khác (Nhập tay)" ? customDestination : selectedDestination;
    
    if (!finalDestination.trim()) {
        setError('Vui lòng chọn hoặc nhập địa điểm muốn đến.');
        return;
    }

    setIsLoading(true);
    setError('');
    setResultImage(null);

    try {
      const resultBase64 = await travelOnline(modelImage, finalDestination);
      setResultImage({
        base64: resultBase64,
        mimeType: 'image/png',
        name: `du-lich-${Date.now()}.png`
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Đã xảy ra lỗi không xác định.';
      setError(`Lỗi: ${errorMessage}`);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [modelImage, selectedDestination, customDestination]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
      <div className="flex flex-col gap-6">
        <div className="bg-blue-900/20 border border-blue-700/50 p-4 rounded-lg">
            <h4 className="text-blue-400 font-semibold mb-2 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 0 1-1.161.886l-.143.048a1.107 1.107 0 0 0-.57 1.664c.369.555.169 1.307-.413 1.68l-1.225.95a.75.75 0 0 0 .3 1.322l2.422.451a.75.75 0 0 0 .521-.14l2.609-1.956a.75.75 0 0 0 .185-.853l-1.258-2.643a2.25 2.25 0 0 1 1.76-3.15 2.25 2.25 0 0 1 2.605.776l.163.208c.581.74.558 1.833-.061 2.549l-1.636 2.25a2.25 2.25 0 0 1-1.22.846l-2.022.56a2.25 2.25 0 0 0-1.56 1.75l-.348 1.584c-.206.942-1.373 1.33-1.97.655l-2.812-3.18a2.25 2.25 0 0 1-.58-1.09l-.498-2.122a2.25 2.25 0 0 1 .493-2.03l1.11-1.488a2.25 2.25 0 0 0 .229-.533l.975-3.239a2.25 2.25 0 0 1 1.144-1.29l.718-.328a2.25 2.25 0 0 1 2.268.225Z" />
                </svg>
                Du lịch Online
            </h4>
            <p className="text-sm text-blue-200/70">
                Đi khắp thế giới chỉ với một bức ảnh! Tải ảnh bạn lên, chọn địa điểm và AI sẽ đưa bạn đến đó ngay lập tức.
            </p>
        </div>

        <ImagePanel title="Tải ảnh bạn (1 hoặc nhiều người)" imageFile={modelImage} onImageUpload={setModelImage} />
        
        <div className="bg-secondary rounded-lg p-4 shadow-md">
            <label className="block text-sm font-medium text-gray-300 mb-3">Chọn điểm đến:</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                {destinations.map((dest) => (
                    <button
                        key={dest}
                        onClick={() => setSelectedDestination(dest)}
                        className={`text-left px-4 py-3 rounded-md transition-all border ${
                            selectedDestination === dest 
                            ? 'bg-blue-600 border-blue-400 text-white shadow-md' 
                            : 'bg-primary border-gray-700 text-gray-300 hover:bg-gray-700'
                        }`}
                    >
                        {dest}
                    </button>
                ))}
            </div>
            
            {selectedDestination === "Khác (Nhập tay)" && (
                <div className="mt-4 animate-fade-in">
                    <label htmlFor="custom-dest" className="block text-sm text-gray-400 mb-1">Nhập tên địa điểm:</label>
                    <input
                        id="custom-dest"
                        type="text"
                        value={customDestination}
                        onChange={(e) => setCustomDestination(e.target.value)}
                        placeholder="VD: Cầu Vàng Đà Nẵng, Bắc Cực, Sao Hỏa..."
                        className="w-full bg-primary border border-blue-500 rounded-md p-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        autoFocus
                    />
                </div>
            )}
        </div>

        <CookButton isLoading={isLoading} onClick={handleCook} disabled={!modelImage}>
          <span className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
            </svg>
            Bắt đầu chuyến đi (Cook)
          </span>
        </CookButton>
      </div>

      <div className="bg-secondary rounded-xl shadow-lg p-4 flex flex-col items-center justify-center min-h-[400px]">
        <h3 className="text-lg font-bold text-center mb-4 text-gray-300">Ảnh du lịch của bạn</h3>
        <div className="flex-grow w-full flex flex-col items-center justify-center">
            {isLoading && <LoadingSpinner />}
            {error && !isLoading && <p className="text-red-400 text-center">{error}</p>}
            {!isLoading && !error && resultImage && (
                <div className="w-full flex flex-col items-center gap-4">
                    <img src={`data:${resultImage.mimeType};base64,${resultImage.base64}`} alt="Travel result" className="max-w-full max-h-[50vh] object-contain rounded-md border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.2)]" />
                    <button onClick={() => downloadImage(resultImage.base64, resultImage.mimeType, resultImage.name)} className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors flex items-center shadow-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M12 12.75l4.5-4.5m-4.5 4.5l-4.5-4.5M12 12.75V3" />
                        </svg>
                        Tải về
                    </button>
                </div>
            )}
             {!isLoading && !error && !resultImage && <p className="text-gray-500">Kết quả sẽ xuất hiện ở đây</p>}
        </div>
      </div>
    </div>
  );
};

export default DuLich;
