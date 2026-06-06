// components/LoadingSpinner.tsx (optional file)
import { Loader2 } from 'lucide-react';

export default function LoadingSpinner({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="flex justify-center items-center py-20">
      <button
        disabled
        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-600 to-blue-600 text-white rounded-full shadow-lg animate-pulse"
      >
        <Loader2 className="animate-spin w-5 h-5" />
        {label}
      </button>
    </div>
  );
}
