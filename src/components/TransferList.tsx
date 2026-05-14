import { Trash2, Download, Copy, FileIcon, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTransfers } from '../hooks/useTransfers';
import { Transfer } from '../types';

export default function TransferList() {
  const { transfers, loading, deleteTransfer } = useTransfers();

  if (loading) {
    return (
      <div className="pt-32 pb-40 px-6 max-w-2xl mx-auto space-y-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-24 bg-gray-100 rounded-3xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (transfers.length === 0) {
    return (
      <div className="pt-32 flex flex-col items-center justify-center text-center px-6">
        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
          <Copy className="text-gray-300" size={32} />
        </div>
        <h2 className="text-xl font-bold mb-2">暂无传输内容</h2>
        <p className="text-gray-500 max-w-xs">从您的手机或电脑发送的内容将立即出现在这里。</p>
      </div>
    );
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    // Simple toast would be better but let's keep it minimal
  };

  const formatSize = (bytes?: number) => {
    if (!bytes) return '';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="pt-24 pb-40 px-4 sm:px-6 max-w-2xl mx-auto space-y-4">
      <AnimatePresence initial={false}>
        {transfers.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="group relative bg-white p-5 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200 transition-all"
          >
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-2xl ${item.type === 'file' ? 'bg-blue-50 text-blue-500' : 'bg-gray-50 text-gray-500'}`}>
                {item.type === 'file' ? <FileIcon size={20} /> : <Copy size={20} />}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    {item.createdAt?.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.type === 'text' && (
                      <button onClick={() => handleCopy(item.content)} className="p-2 text-gray-400 hover:text-black hover:bg-gray-50 rounded-lg">
                        <Copy size={16} />
                      </button>
                    )}
                    {item.type === 'file' && (
                      <a href={item.content} target="_blank" rel="noopener noreferrer" download={item.fileName} className="p-2 text-gray-400 hover:text-black hover:bg-gray-50 rounded-lg">
                        <Download size={16} />
                      </a>
                    )}
                    <button onClick={() => deleteTransfer(item.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {item.type === 'text' ? (
                  <p className="text-gray-800 break-words whitespace-pre-wrap">{item.content}</p>
                ) : (
                  <div>
                    <h3 className="font-medium text-gray-900 truncate">{item.fileName}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {item.fileType?.split('/')[1]?.toUpperCase() || 'FILE'} • {formatSize(item.fileSize)}
                    </p>
                    {item.fileType?.startsWith('image/') && (
                      <div className="mt-3 rounded-2xl overflow-hidden bg-gray-50">
                        <img 
                          src={item.content} 
                          alt={item.fileName} 
                          className="max-h-64 object-contain mx-auto"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )}
                    {item.fileType?.startsWith('video/') && (
                      <div className="mt-3 rounded-2xl overflow-hidden bg-gray-50">
                        <video 
                          src={item.content} 
                          controls 
                          className="max-h-64 mx-auto"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
