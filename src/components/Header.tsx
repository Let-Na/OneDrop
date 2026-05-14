import { LogOut, User as UserIcon } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-gray-100 z-50 flex items-center justify-between px-6">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
        </div>
        <h1 className="font-sans font-bold tracking-tight text-xl">OneDrop</h1>
      </div>

      {user && (
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-sm font-medium text-gray-600">
            {user.photoURL ? (
              <img src={user.photoURL} alt="" className="w-6 h-6 rounded-full" />
            ) : (
              <UserIcon size={16} />
            )}
            <span>{user.displayName}</span>
          </div>
          <button 
            onClick={logout}
            className="p-2 text-gray-400 hover:text-black transition-colors"
            title="退出登录"
          >
            <LogOut size={20} />
          </button>
        </div>
      )}
    </header>
  );
}
