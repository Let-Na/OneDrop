import { LogIn, Smartphone, Laptop, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../hooks/useAuth';

export default function LoginOverlay() {
  const { login } = useAuth();

  return (
    <div className="fixed inset-0 bg-white z-[100] flex flex-col items-center justify-center p-6 bg-[radial-gradient(circle_at_50%_0%,#f5f5f5_0%,white_100%)]">
      <div className="w-20 h-20 bg-black rounded-[2.5rem] flex items-center justify-center mb-8 shadow-2xl">
        <Zap className="text-white fill-white" size={40} />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-sm"
      >
        <h1 className="text-4xl font-bold tracking-tight mb-4">OneDrop</h1>
        <p className="text-gray-500 mb-12">
          在您的电脑和手机之间，极速互传文字和高清文件。
        </p>

        <div className="space-y-6 mb-12">
          <div className="flex items-center gap-4 text-left p-4 rounded-3xl bg-gray-50 border border-gray-100">
            <div className="p-3 bg-white rounded-2xl shadow-sm"><Smartphone className="text-gray-400" size={24} /></div>
            <div>
              <p className="font-bold text-sm">手机端发送</p>
              <p className="text-xs text-gray-500">发送图片、视频或文字</p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-left p-4 rounded-3xl bg-gray-50 border border-gray-100">
            <div className="p-3 bg-white rounded-2xl shadow-sm"><Laptop className="text-gray-400" size={24} /></div>
            <div>
              <p className="font-bold text-sm">电脑端接收</p>
              <p className="text-xs text-gray-500">即时下载文件或复制文字</p>
            </div>
          </div>
        </div>

        <button 
          onClick={login}
          className="w-full flex items-center justify-center gap-3 bg-black text-white p-5 rounded-3xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-black/10"
        >
          <LogIn size={20} />
          使用 Google 账号登录
        </button>

        <p className="mt-8 text-[10px] uppercase tracking-widest text-gray-400 font-bold">
          在所有设备上使用同一账号即可自动配对
        </p>
      </motion.div>
    </div>
  );
}
