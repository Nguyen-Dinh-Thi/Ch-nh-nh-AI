
import React, { useState, useCallback } from 'react';
import { ImageFile } from '../../types';
import { editImage, describeImage } from '../../services/geminiService';
import { downloadImage } from '../../utils/imageUtils';
import ImagePanel from '../ui/ImagePanel';
import CookButton from '../ui/CookButton';
import LoadingSpinner from '../ui/LoadingSpinner';

type SubMode = 'ghep' | 'taoprompt';

const GhepAnh: React.FC = () => {
  const [subMode, setSubMode] = useState<SubMode>('ghep');

  // State for "Ghép" mode
  const [sourceImageGhep, setSourceImageGhep] = useState<ImageFile | null>(null);
  const [promptGhep, setPromptGhep] = useState<string>('');
  const [resultImageGhep, setResultImageGhep] = useState<ImageFile | null>(null);
  const [isLoadingGhep, setIsLoadingGhep] = useState<boolean>(false);
  const [errorGhep, setErrorGhep] = useState<string>('');
  
  // State for "Tạo prompt" mode
  const [sourceImagePrompt, setSourceImagePrompt] = useState<ImageFile | null>(null);
  const [generatedPrompt, setGeneratedPrompt] = useState<string>('');
  const [isLoadingPrompt, setIsLoadingPrompt] = useState<boolean>(false);
  const [errorPrompt, setErrorPrompt] = useState<string>('');
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const handleGhepCook = useCallback(async () => {
    if (!sourceImageGhep || !promptGhep.trim()) {
      setErrorGhep('Vui lòng tải ảnh lên và nhập prompt.');
      return;
    }
    setIsLoadingGhep(true);
    setErrorGhep('');
    setResultImageGhep(null);
    try {
      const resultBase64 = await editImage(promptGhep, sourceImageGhep);
      setResultImageGhep({ base64: resultBase64, mimeType: 'image/png', name: sourceImageGhep.name });
    } catch (err) {
      setErrorGhep(err instanceof Error ? err.message : 'Lỗi không xác định.');
    } finally {
      setIsLoadingGhep(false);
    }
  }, [sourceImageGhep, promptGhep]);

  const handleGeneratePrompt = useCallback(async (mode: 'detailed' | 'person') => {
    if (!sourceImagePrompt) {
      setErrorPrompt('Vui lòng tải ảnh lên trước.');
      return;
    }
    setIsLoadingPrompt(true);
    setErrorPrompt('');
    setGeneratedPrompt('');
    setIsCopied(false);
    try {
      const resultText = await describeImage(sourceImagePrompt, mode);
      setGeneratedPrompt(resultText);
    } catch (err) {
      setErrorPrompt(err instanceof Error ? err.message : 'Lỗi không xác định.');
    } finally {
      setIsLoadingPrompt(false);
    }
  }, [sourceImagePrompt]);
  
  const handleCopyPrompt = useCallback(() => {
    if (!generatedPrompt) return;
    navigator.clipboard.writeText(generatedPrompt);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  }, [generatedPrompt]);

  const renderGhepMode = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="flex flex-col gap-6">
        <ImagePanel title="Ảnh nền" imageFile={sourceImageGhep} onImageUpload={setSourceImageGhep} />
        <textarea
            value={promptGhep}
            onChange={(e) => setPromptGhep(e.target.value)}
            placeholder="Mô tả những gì bạn muốn thêm hoặc thay đổi trong ảnh..."
            className="w-full bg-secondary border border-gray-600 rounded-md p-2 text-gray-200 focus:ring-accent focus:border-accent"
            rows={4}
          />
        <CookButton isLoading={isLoadingGhep} onClick={handleGhepCook} disabled={!sourceImageGhep}>
          Ghép ảnh
        </CookButton>
      </div>
      <div className="bg-secondary rounded-xl shadow-lg p-4 flex flex-col items-center justify-center min-h-[400px]">
        <h3 className="text-lg font-bold text-center mb-4 text-gray-300">Kết quả</h3>
        <div className="flex-grow w-full flex flex-col items-center justify-center">
            {isLoadingGhep && <LoadingSpinner />}
            {errorGhep && !isLoadingGhep && <p className="text-red-400 text-center">{errorGhep}</p>}
            {!isLoadingGhep && !errorGhep && resultImageGhep && (
                <div className="w-full flex flex-col items-center gap-4">
                    <img src={`data:${resultImageGhep.mimeType};base64,${resultImageGhep.base64}`} alt="Result" className="max-w-full max-h-[50vh] object-contain rounded-md" />
                    <button onClick={() => downloadImage(resultImageGhep.base64, resultImageGhep.mimeType, resultImageGhep.name)} className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors">
                        Tải về
                    </button>
                </div>
            )}
             {!isLoadingGhep && !errorGhep && !resultImageGhep && <p className="text-gray-500">Kết quả sẽ xuất hiện ở đây</p>}
        </div>
      </div>
    </div>
  );
  
  const renderTaoPromptMode = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="flex flex-col gap-6">
        <ImagePanel title="Ảnh cần phân tích" imageFile={sourceImagePrompt} onImageUpload={setSourceImagePrompt} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <CookButton isLoading={isLoadingPrompt} onClick={() => handleGeneratePrompt('detailed')} disabled={!sourceImagePrompt}>Phân giải nguyên bản</CookButton>
            <CookButton isLoading={isLoadingPrompt} onClick={() => handleGeneratePrompt('person')} disabled={!sourceImagePrompt}>Phân tích để ghép</CookButton>
        </div>
      </div>
       <div className="bg-secondary rounded-xl shadow-lg p-4 flex flex-col items-center justify-center min-h-[400px]">
        <h3 className="text-lg font-bold text-center mb-4 text-gray-300">Prompt được tạo</h3>
        <div className="flex-grow w-full flex flex-col items-center justify-center">
            {isLoadingPrompt && <LoadingSpinner />}
            {errorPrompt && !isLoadingPrompt && <p className="text-red-400 text-center">{errorPrompt}</p>}
            {!isLoadingPrompt && !errorPrompt && generatedPrompt && (
                <div className="w-full h-full flex flex-col gap-4">
                    <textarea value={generatedPrompt} readOnly className="w-full flex-grow bg-gray-900/50 border border-gray-600 rounded-md p-2 text-gray-200" rows={10}></textarea>
                    <button 
                      onClick={handleCopyPrompt} 
                      disabled={isCopied}
                      className={`text-white px-4 py-2 rounded-md transition-colors self-center ${isCopied ? 'bg-green-600 cursor-default' : 'bg-blue-600 hover:bg-blue-700'}`}
                    >
                        {isCopied ? 'Đã sao chép!' : 'Sao chép Prompt'}
                    </button>
                </div>
            )}
             {!isLoadingPrompt && !errorPrompt && !generatedPrompt && <p className="text-gray-500">Prompt sẽ xuất hiện ở đây</p>}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div className="flex justify-center bg-secondary rounded-lg p-1">
        <button onClick={() => setSubMode('ghep')} className={`px-4 py-2 w-1/2 rounded-md transition-colors ${subMode === 'ghep' ? 'bg-accent text-white' : 'hover:bg-gray-600'}`}>Ghép</button>
        <button onClick={() => setSubMode('taoprompt')} className={`px-4 py-2 w-1/2 rounded-md transition-colors ${subMode === 'taoprompt' ? 'bg-accent text-white' : 'hover:bg-gray-600'}`}>Tạo Prompt</button>
      </div>
      {subMode === 'ghep' ? renderGhepMode() : renderTaoPromptMode()}
    </div>
  );
};

export default GhepAnh;
