'use client';
import Link from 'next/link';
export default function LegalBar() {
  const openCookieSettings = () => {
    window.dispatchEvent(new Event('open-cookie-banner'));
  };
  return (
    <div className="border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-x-5 gap-y-3 px-4 py-4 text-sm text-gray-600 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-x-3 gap-y-1">
          <Link href="/privacy" className="hover:text-gray-900">Privacy</Link>
          <Link href="/cookies" className="hover:text-gray-900">Cookies</Link>
          <Link href="/disclaimer" className="hover:text-gray-900">Disclaimer</Link>
          <Link href="/contact" className="hover:text-gray-900">Contact</Link>
          <Link href="/over" className="hover:text-gray-900">Over ons</Link>
          <button type="button" className="hover:text-gray-900" onClick={openCookieSettings}>
            Cookie-instellingen
          </button>
        </div>
        <div className="text-xs text-slate-600">© {new Date().getFullYear()} Hazier</div>
      </div>
    </div>
  );
}