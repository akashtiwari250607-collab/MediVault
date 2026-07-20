export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-border-subtle py-5 px-8 text-xs text-text-muted">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <p className="font-bold text-text-main">MediVault</p>
          <p className="text-[11px] mt-0.5">Secure Healthcare Management Solutions.</p>
          <p className="text-[11px] mt-0.5">© 2024 MediVault. All rights reserved.</p>
        </div>
        <div className="flex items-center gap-8">
          <a href="#privacy" className="hover:text-blue-600 transition-colors font-medium">Privacy Policy</a>
          <a href="#terms" className="hover:text-blue-600 transition-colors font-medium">Terms of Service</a>
          <a href="#hipaa" className="hover:text-blue-600 transition-colors font-medium">HIPAA Compliance</a>
          <a href="#support" className="hover:text-blue-600 transition-colors font-medium">Contact Support</a>
        </div>
      </div>
    </footer>
  );
}
