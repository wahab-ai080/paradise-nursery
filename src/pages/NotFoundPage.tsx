import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-8">
      <div className="max-w-lg text-center">
        <p className="text-6xl font-bold text-slate-900 mb-4">404</p>
        <h1 className="text-2xl font-semibold text-slate-800 mb-2">Page not found</h1>
        <p className="text-slate-600 mb-8">The page you are looking for does not exist.</p>
        <Link
          to="/"
          className="inline-flex items-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-700 transition-colors"
        >
          Back home
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
