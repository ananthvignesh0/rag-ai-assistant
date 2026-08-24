import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { X, Sliders, Palette, Database, KeyRound } from 'lucide-react';
import { useChatStore } from '../store/chatStore';

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
}

export default function SettingsModal({ open, onClose }: SettingsModalProps) {
  const { theme, toggleTheme } = useChatStore();

  return (
    <Transition show={open} as={Fragment}>
      <Dialog onClose={onClose} className="relative z-50">
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-200" enterFrom="opacity-0" enterTo="opacity-100"
          leave="ease-in duration-150" leaveFrom="opacity-100" leaveTo="opacity-0"
        >
          <div className="fixed inset-0 backdrop-blur-sm" style={{ background: 'rgba(0,0,0,0.6)' }} />
        </Transition.Child>

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-200" enterFrom="opacity-0 scale-95 translate-y-4"
            enterTo="opacity-100 scale-100 translate-y-0"
            leave="ease-in duration-150" leaveFrom="opacity-100 scale-100 translate-y-0"
            leaveTo="opacity-0 scale-95 translate-y-4"
          >
            <Dialog.Panel
              className="glass-strong rounded-2xl w-full p-6"
              style={{ maxWidth: '28rem', border: '1px solid rgba(255,255,255,0.15)', boxShadow: 'var(--shadow-glass-lg)' }}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ background: 'hsl(210 100% 55% / 0.15)' }}>
                    <Sliders size={14} style={{ color: 'var(--color-accent-400)' }} />
                  </div>
                  <Dialog.Title className="font-bold" style={{ color: 'var(--color-dark-50)' }}>Settings</Dialog.Title>
                </div>
                <button onClick={onClose} className="btn-icon"><X size={16} /></button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {/* Appearance */}
                <SettingSection icon={Palette} title="Appearance">
                  <div className="flex items-center justify-between">
                    <span className="text-sm" style={{ color: 'var(--color-dark-300)' }}>Theme</span>
                    <button
                      onClick={toggleTheme}
                      style={{
                        position: 'relative',
                        display: 'inline-flex',
                        height: '1.5rem',
                        width: '2.75rem',
                        alignItems: 'center',
                        borderRadius: '9999px',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'background 0.2s',
                        background: theme === 'dark' ? 'var(--color-accent-600)' : 'var(--color-dark-500)',
                      }}
                    >
                      <span style={{
                        display: 'inline-block',
                        width: '1rem',
                        height: '1rem',
                        borderRadius: '50%',
                        background: 'white',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
                        transition: 'transform 0.2s',
                        transform: theme === 'dark' ? 'translateX(1.5rem)' : 'translateX(0.25rem)',
                      }} />
                    </button>
                  </div>
                  <p className="text-xs mt-1" style={{ color: 'var(--color-dark-500)' }}>
                    {theme === 'dark' ? '🌙 Dark mode' : '☀️ Light mode'}
                  </p>
                </SettingSection>

                {/* Model */}
                <SettingSection icon={Database} title="AI Model">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {['mistral-small-2506', 'mistral-medium-2505', 'mistral-large-2411'].map((m) => (
                      <label key={m} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
                        <input type="radio" name="model" value={m} defaultChecked={m === 'mistral-small-2506'} />
                        <span className="text-sm" style={{ color: 'var(--color-dark-300)', fontFamily: 'var(--font-mono)' }}>{m}</span>
                      </label>
                    ))}
                  </div>
                </SettingSection>

                {/* API Key */}
                <SettingSection icon={KeyRound} title="API Keys">
                  <div>
                    <label className="text-xs block mb-1" style={{ color: 'var(--color-dark-500)' }}>Mistral API Key</label>
                    <input type="password" placeholder="Set in .env file" className="input-base" disabled />
                    <p className="text-xs mt-1" style={{ color: 'var(--color-dark-600)' }}>
                      Keys are managed via the <code style={{ color: 'var(--color-accent-400)' }}>.env</code> file.
                    </p>
                  </div>
                </SettingSection>
              </div>

              <div className="mt-6 pt-4 flex justify-end" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <button onClick={onClose} className="btn-primary text-sm">Close Settings</button>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
}

function SettingSection({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) {
  return (
    <div className="glass rounded-xl p-4" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
      <div className="flex items-center gap-2 mb-3">
        <Icon size={13} style={{ color: 'var(--color-accent-400)' }} />
        <h3 className="text-sm font-semibold" style={{ color: 'var(--color-dark-100)' }}>{title}</h3>
      </div>
      {children}
    </div>
  );
}
