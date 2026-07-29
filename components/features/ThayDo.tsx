import React, { useState, useCallback } from 'react';
import { ImageFile } from '../../types';
import { virtualTryOn } from '../../services/geminiService';
import { downloadImage } from '../../utils/imageUtils';
import ImagePanel from '../ui/ImagePanel';
import CookButton from '../ui/CookButton';
import LoadingSpinner from '../ui/LoadingSpinner';

const ThayDo: React.FC = () => {
  // App State
  const [mode, setMode] = useState<'upload' | 'describe'>('upload'); 
  const [modelImage, setModelImage] = useState<ImageFile | null>(null);
  
  // States for Upload/Describe Modes
  const [garmentImage, setGarmentImage] = useState<ImageFile | null>(null);
  const [description, setDescription] = useState<string>('');
  
  // Result State
  const [resultImage, setResultImage] = useState<ImageFile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleCook = useCallback(async () => {
    if (!modelImage) {
      setError('Vui lòng tải lên ảnh người mẫu.');
      return;
    }

    let finalDescription = "";
    let finalGarmentImage = null;

    if (mode === 'upload') {
        if (!garmentImage) {
            setError('Vui lòng tải lên ảnh trang phục.');
            return;
        }
        finalGarmentImage = garmentImage;
        finalDescription = description || "Replace the outfit with this professional garment design.";
    } else if (mode === 'describe') {
        if (!description.trim()) {
            setError('Vui lòng nhập mô tả trang phục.');
            return;
        }
        finalDescription = description;
    }

    setIsLoading(true);
    setError('');
    setResultImage(null);

    try {
      const resultBase64 = await virtualTryOn(modelImage, finalGarmentImage, finalDescription);
      setResultImage({ base64: resultBase64, mimeType: 'image/png', name: `vip-tryon-${Date.now()}.png` });
    } catch (err: any) {
      setError(err.message || 'Hệ thống an toàn đã chặn yêu cầu này.');
    } finally {
      setIsLoading(false);
    }
  }, [modelImage, garmentImage, description, mode]);

  return (
    <div className="animate-fade-in flex flex-col gap-10">
        <div className="flex justify-center bg-white/5 p-1 rounded-2xl w-full max-w-md mx-auto gap-1 border border-white/5">
             <button onClick={() => setMode('upload')} className={`px-6 py-2.5 flex-1 rounded-xl transition-all font-bold text-[10px] uppercase tracking-widest ${mode === 'upload' ? 'bg-accent-purple text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'}`}>Tải ảnh đồ</button>
             <button onClick={() => setMode('describe')} className={`px-6 py-2.5 flex-1 rounded-xl transition-all font-bold text-[10px] uppercase tracking-widest ${mode === 'describe' ? 'bg-accent-purple text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'}`}>Mô tả</button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <ImagePanel title="1. CHỌN NGƯỜI MẪU" imageFile={modelImage} onImageUpload={setModelImage} />
            
            {mode === 'upload' && (
                <div className="flex flex-col h-full gap-6">
                    <ImagePanel title="2. CHỌN TRANG PHỤC" imageFile={garmentImage} onImageUpload={setGarmentImage} />
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Yêu cầu thêm (VD: chất liệu nhung, ánh sáng studio...)"
                        className="w-full bg-secondary border border-white/10 rounded-xl p-4 text-gray-300 focus:ring-2 focus:ring-accent-purple focus:outline-none text-sm h-32"
                    />
                </div>
            )}

            {mode === 'describe' && (
                <div className="glass-card rounded-2xl p-8 flex flex-col h-full border border-white/5">
                    <h3 className="text-xl font-black mb-6 text-accent-purple uppercase tracking-tight">2. MÔ TẢ TRANG PHỤC</h3>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="VD: Váy dạ hội đỏ cúp ngực sang trọng, phong cách thời trang Pháp..."
                        className="w-full flex-grow bg-primary border border-white/10 rounded-xl p-5 text-lg text-gray-200 focus:ring-2 focus:ring-accent-purple focus:outline-none resize-none"
                    />
                </div>
            )}
        </div>

        <div className="w-full max-w-md mx-auto">
            <CookButton isLoading={isLoading} onClick={handleCook} disabled={!modelImage}>
                <span className="flex items-center gap-3 font-black tracking-widest text-sm uppercase">
                    {isLoading ? "ĐANG RENDER VIP..." : "BẮT ĐẦU THAY ĐỒ"}
                </span>
            </CookButton>
        </div>

        <div className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center min-h-[450px] border border-white/10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent-purple to-transparent opacity-50"></div>
            <h3 className="text-[10px] font-black text-center mb-6 text-gray-500 uppercase tracking-[0.4em]">KẾT QUẢ CHUYÊN NGHIỆP</h3>
            <div className="flex-grow w-full flex flex-col items-center justify-center">
                {isLoading && <LoadingSpinner />}
                {error && !isLoading && (
                  <div className="flex flex-col items-center gap-4 text-center max-w-sm p-8 bg-red-950/20 rounded-3xl border border-red-500/30">
                    <div className="w-14 h-14 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center mb-2 animate-pulse">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-8 h-8">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
                      </svg>
                    </div>
                    <p className="text-red-400 text-[11px] font-black leading-relaxed uppercase">{error}</p>
                    <div className="h-[1px] w-12 bg-red-500/30"></div>
                    <p className="text-gray-600 text-[9px] uppercase font-bold tracking-tight">Vui lòng thử ảnh người mẫu khác hoặc mô tả kín đáo hơn để vượt qua hệ thống an toàn.</p>
                  </div>
                )}
                {!isLoading && !error && resultImage && (
                    <div className="w-full flex flex-col items-center gap-6 animate-fade-in">
                        <img src={`data:${resultImage.mimeType};base64,${resultImage.base64}`} alt="Result" className="max-w-full max-h-[65vh] object-contain rounded-xl shadow-[0_25px_60px_rgba(0,0,0,0.6)] border border-white/10" />
                        <button onClick={() => downloadImage(resultImage.base64, resultImage.mimeType, resultImage.name)} className="bg-white text-black px-12 py-4 rounded-xl hover:bg-gray-200 transition-all font-black text-[10px] uppercase tracking-widest flex items-center shadow-xl active:scale-95">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 mr-2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M12 12.75l4.5-4.5m-4.5 4.5l-4.5-4.5M12 12.75V3" />
                            </svg>
                            TẢI ẢNH CHẤT LƯỢNG CAO
                        </button>
                    </div>
                )}
                 {!isLoading && !error && !resultImage && (
                    <div className="text-center opacity-20 flex flex-col items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-20 h-20 mb-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z" />
                        </svg>
                        <p className="text-white font-bold text-[10px] uppercase tracking-[0.3em]">Hệ thống đã sẵn sàng</p>
                    </div>
                 )}
            </div>
        </div>
    </div>
  );
};

export default ThayDo;
