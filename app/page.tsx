import { ArrowRight, Calculator, Microscope, FlaskConical } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main>
      <section className="py-24 px-6 bg-gradient-to-b from-white to-slate-50 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Precision tools for <span className="text-green-600">agricultural research.</span>
          </h1>
          <p className="mt-8 text-xl text-slate-600 max-w-2xl mx-auto">
            Mathematically robust tools for nutrient management and laboratory research. 
            Simplified, precise, and open-access.
          </p>
          <div className="mt-10">
            <Link href="/tools/npk-calculator" className="bg-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition-all inline-flex items-center">
              Explore NPK Tool <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <Link href="/tools/npk-calculator" className="group p-8 rounded-3xl bg-white border border-slate-200 hover:border-green-500 transition-all hover:shadow-xl">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
            <Calculator size={24} />
          </div>
          <h3 className="text-2xl font-bold text-slate-900">Fertilizer & NPK</h3>
          <p className="mt-4 text-slate-500 text-sm">
            Optimize nutrient delivery using linear optimization. Supports custom NPK grades.
          </p>
        </Link>

        <div className="p-8 rounded-3xl bg-slate-50 border border-dashed border-slate-300 opacity-60">
          <FlaskConical className="text-slate-400 mb-6" size={24} />
          <h3 className="text-2xl font-bold text-slate-400">Lab Dilutions</h3>
          <p className="mt-4 text-slate-400 text-sm">Calculate molarity and serial dilution protocols. (Coming Soon)</p>
        </div>

        <div className="p-8 rounded-3xl bg-slate-50 border border-dashed border-slate-300 opacity-60">
          <Microscope className="text-slate-400 mb-6" size={24} />
          <h3 className="text-2xl font-bold text-slate-400">Pathology Index</h3>
          <p className="mt-4 text-slate-400 text-sm">Disease severity and incidence index tools. (Coming Soon)</p>
        </div>
      </section>
    </main>
  );
}