import { useState, useMemo } from 'react';
import { formatPrice } from '../../data/inventory.js';

/*
 * ESTIMATED MONTHLY PAYMENT CALCULATOR (client-side estimate only)
 * ----------------------------------------------------------------------------
 * Uses the standard fixed-rate loan amortization formula:
 *
 *        P · r · (1 + r)^n
 *   M = ---------------------
 *         (1 + r)^n − 1
 *
 *   where:
 *     P = principal financed   = vehicle price − down payment
 *     r = monthly interest rate = (APR / 100) / 12
 *     n = number of payments    = term in months
 *     M = monthly payment
 *
 * When APR is 0, the formula above divides by zero, so we fall back to the
 * simple even split: M = P / n. Results are estimates and exclude taxes, fees,
 * and title — clearly disclaimed in the UI.
 */
function calcMonthlyPayment(principal, apr, months) {
  if (principal <= 0 || months <= 0) return 0;
  const r = apr / 100 / 12; // monthly rate
  if (r === 0) return principal / months; // 0% APR edge case
  const factor = Math.pow(1 + r, months);
  return (principal * r * factor) / (factor - 1);
}

export default function PaymentCalculator({ price }) {
  // Sensible defaults: 10% down, 72-month term, mid-range APR.
  const [down, setDown] = useState(Math.round(price * 0.1));
  const [term, setTerm] = useState(72);
  const [apr, setApr] = useState(5.9);

  const { principal, monthly, totalInterest } = useMemo(() => {
    const principalAmt = Math.max(0, price - down);
    const m = calcMonthlyPayment(principalAmt, apr, term);
    const totalPaid = m * term;
    return {
      principal: principalAmt,
      monthly: m,
      totalInterest: Math.max(0, totalPaid - principalAmt),
    };
  }, [price, down, term, apr]);

  const fieldCls =
    'h-11 w-full rounded-lg border border-ink-600 bg-ink-900 px-3 text-paper focus:border-electric-400 focus:outline-none';

  return (
    <div className="surface-card p-6">
      <h3 className="font-display text-lg font-600">Estimate your payment</h3>
      <p className="mt-1 text-xs text-slate">Adjust the figures below for a quick estimate.</p>

      {/* Result */}
      <div className="mt-5 flex items-end justify-between rounded-xl bg-electric-500/10 px-5 py-4">
        <div>
          <p className="text-xs text-mist">Est. monthly payment</p>
          <p className="font-display text-3xl font-700 text-electric-300">
            {formatPrice(Math.round(monthly))}
            <span className="text-base font-500 text-mist">/mo</span>
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate">Amount financed</p>
          <p className="text-sm font-600 text-paper">{formatPrice(Math.round(principal))}</p>
        </div>
      </div>

      {/* Inputs */}
      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor="calc-down" className="mb-1.5 block text-sm font-medium text-mist">
            Down payment: <span className="font-600 text-paper">{formatPrice(down)}</span>
          </label>
          <input
            id="calc-down"
            type="range"
            min={0}
            max={price}
            step={500}
            value={down}
            onChange={(e) => setDown(Number(e.target.value))}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-ink-600 accent-electric-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="calc-term" className="mb-1.5 block text-sm font-medium text-mist">
              Term (months)
            </label>
            <select id="calc-term" value={term} onChange={(e) => setTerm(Number(e.target.value))} className={fieldCls}>
              {[36, 48, 60, 72, 84].map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="calc-apr" className="mb-1.5 block text-sm font-medium text-mist">
              APR (%)
            </label>
            <input
              id="calc-apr"
              type="number"
              min={0}
              max={25}
              step={0.1}
              value={apr}
              onChange={(e) => setApr(Math.max(0, Math.min(25, Number(e.target.value) || 0)))}
              className={fieldCls}
            />
          </div>
        </div>
      </div>

      <p className="mt-4 text-xs text-slate">
        Total estimated interest: {formatPrice(Math.round(totalInterest))}. Estimate only — excludes
        taxes, title, and dealer fees, and does not constitute a financing offer.
      </p>
    </div>
  );
}
