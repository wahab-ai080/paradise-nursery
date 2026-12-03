import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-8">
      <div className="max-w-lg text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-slate-900 text-white mb-6">
          <Sparkles className="w-7 h-7" />
        </div>
        <h1 className="text-4xl font-bold text-slate-900 tracking-tight mb-3">
          Welcome to your app
        </h1>
        <p className="text-slate-600 leading-relaxed mb-8">
          Vite, React Router, and Redux Toolkit are set up and ready to go.
          Start building your pages in <span className="font-medium text-slate-800">src/pages</span>.
        </p>
        <Link
          to="/about"
          className="inline-flex items-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-700 transition-colors"
        >
          Go to About page
        </Link>
      </div>
    </div>
  );
}

export default HomePage;
