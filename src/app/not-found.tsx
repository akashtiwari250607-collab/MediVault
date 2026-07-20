import Link from "next/link";
import { AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-text-main flex items-center justify-center p-6">
      <div className="card-bento max-w-md w-full text-center space-y-4 p-8 shadow-xl">
        <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-bold text-text-main">Page Not Found</h2>
        <p className="text-xs text-text-muted">
          The clinical record or route you requested could not be located in the MediVault EHR vault.
        </p>
        <Link
          href="/"
          className="inline-block px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl shadow-md transition-colors"
        >
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
}
