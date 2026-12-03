import { Link } from 'react-router-dom';
import { useAppSelector } from '@/app/hooks';
import { selectCount } from '@/features/counter/counterSlice';

function AboutPage() {
  const count = useAppSelector(selectCount);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-8">
      <div className="max-w-lg text-center">
        <h1 className="text-4xl font-bold text-slate-900 tracking-tight mb-3">About</h1>
        <p className="text-slate-600 leading-relaxed mb-8">
          This page reads from the Redux store. Counter value:{' '}
          <span className="font-semibold text-slate-900">{count}</span>
        </p>
        <Link
          to="/"
          className="inline-flex items-center rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-white transition-colors"
        >
          Back home
        </Link>
      </div>
    </div>
  );
}

export default AboutPage;
