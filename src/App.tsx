import { useAuth } from './hooks/useAuth';
import Header from './components/Header';
import TransferList from './components/TransferList';
import TransferInput from './components/TransferInput';
import LoginOverlay from './components/LoginOverlay';

export default function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white">
        <div className="w-12 h-12 border-4 border-gray-100 border-t-black rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <LoginOverlay />;
  }

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <Header />
      <main className="relative pb-32">
        <TransferList />
        <TransferInput />
      </main>
    </div>
  );
}
