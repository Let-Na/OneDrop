import { useState, useRef, ChangeEvent } from 'react';
import { Send, Image, File as FileIcon, X, Plus, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTransfers } from '../hooks/useTransfers';

export default function TransferInput() {
  const [text, setText] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { sendText, uploadFile, uploadProgress } = useTransfers();

  const handleSend = async () => {
    if (!text.trim()) return;
    await sendText(text);
    setText('');
    setIsExpanded(false);
  };

  const handleFileSelect = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await uploadFile(file);
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 sm:p-8 flex justify-center pointer-events-none z-50">
      <motion.div 
        layout
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-gray-100 pointer-events-auto overflow-hidden"
      >
        {uploadProgress !== null && (
          <div className="absolute top-0 left-0 h-1 bg-black transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
        )}

        <div className="p-2 flex items-center gap-2">
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className={`p-3 rounded-2xl transition-colors ${isExpanded ? 'bg-black text-white' : 'hover:bg-gray-100 text-gray-500'}`}
          >
            <Plus size={24} className={`transition-transform duration-300 ${isExpanded ? 'rotate-45' : ''}`} />
          </button>

          <input 
            type="text"
            placeholder="输入文字并发送..."
            className="flex-1 px-4 py-3 bg-transparent outline-none text-gray-800"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onFocus={() => setIsExpanded(true)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />

          <input 
            type="file"
            className="hidden"
            ref={fileInputRef}
            onChange={handleFileSelect}
          />

          {uploadProgress !== null ? (
            <div className="p-3">
              <Loader2 className="animate-spin text-gray-400" size={24} />
            </div>
          ) : (
            <button 
              onClick={handleSend}
              disabled={!text.trim()}
              className={`p-3 rounded-2xl transition-all ${text.trim() ? 'bg-black text-white hover:scale-105 active:scale-95' : 'text-gray-300'}`}
            >
              <Send size={24} />
            </button>
          )}
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="px-4 pb-4 border-t border-gray-50 bg-gray-50/50"
            >
              <div className="grid grid-cols-2 gap-3 mt-4">
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center justify-center gap-3 p-4 bg-white rounded-2xl border border-gray-200 hover:border-black transition-colors group"
                >
                  <Image size={20} className="text-gray-400 group-hover:text-black" />
                  <span className="text-sm font-medium">图片 / 视频</span>
                </button>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center justify-center gap-3 p-4 bg-white rounded-2xl border border-gray-200 hover:border-black transition-colors group"
                >
                  <FileIcon size={20} className="text-gray-400 group-hover:text-black" />
                  <span className="text-sm font-medium">任意文件</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
