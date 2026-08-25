export interface Fertilizer {
  id: string;
  name: string;
  n: number; p: number; k: number;
}

export interface SolverResult {
  status: 'SUCCESS' | 'INFEASIBLE' | 'ERROR';
  amounts: Record<string, number>;
  supplied: { n: number; p: number; k: number };
  oversupply: { n: number; p: number; k: number };
}

export class AgriLabSolver {
  static solve(target: { n: number, p: number, k: number }, sources: Fertilizer[]): SolverResult {
    if (sources.length === 0) return { status: 'ERROR', amounts: {}, supplied: {n:0,p:0,k:0}, oversupply: {n:0,p:0,k:0} };
    let remN = Math.max(0, target.n);
    let remP = Math.max(0, target.p);
    let remK = Math.max(0, target.k);
    const amounts: Record<string, number> = {};
    const supplied = { n: 0, p: 0, k: 0 };
    const sortedSources = [...sources].sort((a, b) => b.p - a.p);
    const pSrc = sortedSources.find(s => s.p > 0);
    if (pSrc && remP > 0) {
      const amt = remP / (pSrc.p / 100);
      amounts[pSrc.id] = amt;
      this.updateSupplied(supplied, pSrc, amt);
      remN -= (amt * (pSrc.n / 100)); remP = 0; remK -= (amt * (pSrc.k / 100));
    }
    const kSrc = sortedSources.sort((a,b) => b.k - a.k).find(s => s.k > 0);
    if (kSrc && remK > 0) {
      const amt = remK / (kSrc.k / 100);
      amounts[kSrc.id] = (amounts[kSrc.id] || 0) + amt;
      this.updateSupplied(supplied, kSrc, amt);
      remN -= (amt * (kSrc.n / 100)); remK = 0;
    }
    const nSrc = sortedSources.sort((a,b) => b.n - a.n).find(s => s.n > 0);
    if (nSrc && remN > 0) {
      const amt = remN / (nSrc.n / 100);
      amounts[nSrc.id] = (amounts[nSrc.id] || 0) + amt;
      this.updateSupplied(supplied, nSrc, amt);
    }
    return {
      status: (supplied.p < target.p - 0.1) ? 'INFEASIBLE' : 'SUCCESS',
      amounts, supplied,
      oversupply: { n: Math.max(0, supplied.n - target.n), p: Math.max(0, supplied.p - target.p), k: Math.max(0, supplied.k - target.k) }
    };
  }
  private static updateSupplied(supplied: any, src: Fertilizer, amt: number) {
    supplied.n += amt * (src.n / 100); supplied.p += amt * (src.p / 100); supplied.k += amt * (src.k / 100);
  }
}