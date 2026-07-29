
import React, { useState, useCallback } from 'react';
import { AppMode } from './types';
import ChinhAnh from './components/features/ChinhAnh';
import DuLich from './components/features/DuLich';
import GhepAnh from './components/features/GhepAnh';
import TaoMoi from './components/features/TaoMoi';
import PhucChe from './components/features/PhucChe';
import ThayDo from './components/features/ThayDo';
import TabButton from './components/ui/TabButton';

const iconPencil = <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2"><path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" /></svg>;
const iconGlobe = <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2"><path strokeLinecap="round" strokeLinejoin="round" d="M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 0 1-1.161.886l-.143.048a1.107 1.107 0 0 0-.57 1.664c.369.555.169 1.307-.413 1.68l-1.225.95a.75.75 0 0 0 .3 1.322l2.422.451a.75.75 0 0 0 .521-.14l2.609-1.956a.75.75 0 0 0 .185-.853l-1.258-2.643a2.25 2.25 0 0 1 1.76-3.15 2.25 2.25 0 0 1 2.605.776l.163.208c.581.74.558 1.833-.061 2.549l-1.636 2.25a2.25 2.25 0 0 1-1.22.846l-2.022.56a2.25 2.25 0 0 0-1.56 1.75l-.348 1.584c-.206.942-1.373 1.33-1.97.655l-2.812-3.18a2.25 2.25 0 0 1-.58-1.09l-.498-2.122a2.25 2.25 0 0 1 .493-2.03l1.11-1.488a2.25 2.25 0 0 0 .229-.533l.975-3.239a2.25 2.25 0 0 1 1.144-1.29l.718-.328a2.25 2.25 0 0 1 2.268.225Z" /></svg>;
const iconPhoto = <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2"><path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" /></svg>;
const iconSparkles = <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2"><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" /></svg>;
const iconRestore = <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>;
const iconShirt = <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg>;

export default function App() {
  const [mode, setMode] = useState<AppMode>(AppMode.ChinhAnh);

  const renderContent = useCallback(() => {
    switch (mode) {
      case AppMode.ChinhAnh: return <ChinhAnh />;
      case AppMode.DuLich: return <DuLich />;
      case AppMode.GhepAnh: return <GhepAnh />;
      case AppMode.TaoMoi: return <TaoMoi />;
      case AppMode.PhucChe: return <PhucChe />;
      case AppMode.ThayDo: return <ThayDo />;
      default: return <ChinhAnh />;
    }
  }, [mode]);

  return (
    <div className="min-h-screen bg-primary flex flex-col items-center p-4 sm:p-6 lg:p-10 transition-all duration-500">
      <header className="w-full max-w-7xl text-center mb-10">
        <div className="inline-block px-3 py-1 mb-4 border border-accent-gold/30 rounded-full bg-accent-gold/5">
          <span className="text-[10px] font-extrabold tracking-[0.2em] text-accent-gold uppercase">Sản phẩm VIP PRO v2.5</span>
        </div>
        <h1 className="text-5xl sm:text-6xl font-black font-display tracking-tight mb-3">
          <span className="vip-gradient-text">STUDIO SIÊU CẤP</span>
        </h1>
        <p className="text-gray-500 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
          Khai thác sức mạnh trí tuệ nhân tạo Gemini 2.5 để chỉnh sửa, ghép mặt và thiết kế thời trang với độ chính xác tuyệt đối.
        </p>
      </header>

      <nav className="w-full max-w-5xl glass-card rounded-2xl p-1.5 mb-10 flex flex-wrap justify-center gap-1.5 shadow-2xl">
        <TabButton icon={iconPencil} label={AppMode.ChinhAnh} isActive={mode === AppMode.ChinhAnh} onClick={() => setMode(AppMode.ChinhAnh)} />
        <TabButton icon={iconShirt} label={AppMode.ThayDo} isActive={mode === AppMode.ThayDo} onClick={() => setMode(AppMode.ThayDo)} />
        <TabButton icon={iconPhoto} label={AppMode.GhepAnh} isActive={mode === AppMode.GhepAnh} onClick={() => setMode(AppMode.GhepAnh)} />
        <TabButton icon={iconGlobe} label={AppMode.DuLich} isActive={mode === AppMode.DuLich} onClick={() => setMode(AppMode.DuLich)} />
        <TabButton icon={iconSparkles} label={AppMode.TaoMoi} isActive={mode === AppMode.TaoMoi} onClick={() => setMode(AppMode.TaoMoi)} />
        <TabButton icon={iconRestore} label={AppMode.PhucChe} isActive={mode === AppMode.PhucChe} onClick={() => setMode(AppMode.PhucChe)} />
      </nav>

      <main className="w-full max-w-7xl flex-grow">
        {renderContent()}
      </main>

      <footer className="mt-12 text-gray-700 text-[10px] font-bold tracking-widest uppercase pb-4">
        &copy; 2025 VIP PRO DIGITAL LABORATORY
      </footer>
    </div>
  );
}
