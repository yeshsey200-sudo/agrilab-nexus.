import './globals.css';
import { Inter } from 'next/font/google';
import Link from 'next/link';
import { Sprout } from 'lucide-react';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'AgriLab Nexus | Scientific Agricultural Research Tools',
  description: 'Precision calculators and research resources for plant scientists, agronomists, and researchers.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#F8FAFC] text-slate-900`}>
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-green-600 p-1.5 rounded-lg">
                <Sprout className="text-white" size={20} />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-slate-900">
                AgriLab<span className="text-green-600">Nexus</span>
              </span>
            </Link>
            <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-600">
              <Link href="/" className="hover:text-green-600 transition-colors">Home</Link>
              <Link href="/tools/npk-calculator" className="hover:text-green-600 transition-colors">NPK Calculator</Link>
            </div>
            <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-800 transition-all">
              Newsletter
            </button>
          </div>
        </nav>

        {children}

        <footer className="bg-white border-t border-slate-200 py-12 mt-20">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Sprout className="text-green-600" size={20} />
                <span className="font-bold text-lg text-slate-900">AgriLab Nexus</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Empowering agricultural research through mathematical precision and open-access scientific tools.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-4">Resources</h4>
              <ul className="text-sm text-slate-600 space-y-2">
                <li><Link href="/tools/npk-calculator">NPK Calculator</Link></li>
                <li>Laboratory Protocols (Soon)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-4">Legal</h4>
              <ul className="text-sm text-slate-600 space-y-2">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-6 pt-8 mt-8 border-t border-slate-100 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} AgriLab Nexus. Global Agricultural Progress.
          </div>
        </footer>
      </body>
    </html>
  );
}