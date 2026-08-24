import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ChatWindow from './components/ChatWindow';
import ChatInput from './components/ChatInput';
import SettingsModal from './components/SettingsModal';

export default function App() {
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--color-dark-800)' }}>
      {/* Ambient glow orbs */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        <div style={{
          position: 'absolute', top: '-10rem', left: '-10rem',
          width: '24rem', height: '24rem',
          background: 'hsl(210 100% 45% / 0.08)',
          borderRadius: '50%', filter: 'blur(80px)',
        }} />
        <div style={{
          position: 'absolute', bottom: '-10rem', right: '-10rem',
          width: '24rem', height: '24rem',
          background: 'hsl(270 80% 50% / 0.08)',
          borderRadius: '50%', filter: 'blur(80px)',
        }} />
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          width: '40rem', height: '40rem',
          background: 'hsl(210 100% 45% / 0.04)',
          borderRadius: '50%', filter: 'blur(100px)',
        }} />
      </div>

      {/* Sidebar */}
      <Sidebar onSettings={() => setSettingsOpen(true)} />

      {/* Main */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, position: 'relative', zIndex: 10 }}>
        <Header />
        <ChatWindow />
        <ChatInput />
      </main>

      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'hsl(220 30% 14%)',
            color: 'hsl(220 20% 90%)',
            border: '1px solid hsl(220 30% 22%)',
            borderRadius: '12px',
            fontSize: '14px',
            fontFamily: 'var(--font-sans)',
          },
          success: { iconTheme: { primary: '#4ade80', secondary: 'transparent' } },
          error:   { iconTheme: { primary: '#f87171', secondary: 'transparent' } },
        }}
      />
    </div>
  );
}
