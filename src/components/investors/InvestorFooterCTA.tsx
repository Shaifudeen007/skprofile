import { investorContactInfo } from '../../data/investors';

export function InvestorFooterCTA() {
  return (
    <section className="py-12 lg:py-16 bg-background border-t border-border relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        {/* Investment Disclaimer */}
        <div className="rounded-xl bg-card/60 border border-border p-6 text-xs text-foreground/60 leading-relaxed">
          <strong className="text-foreground/85 uppercase tracking-wider font-mono block mb-1.5">
            Investment Disclaimer
          </strong>
          This Investor Relations page is provided by {investorContactInfo.company} strictly for
          informational purposes and does not constitute a public offer, solicitation, or
          recommendation to buy or sell any securities. Historical operational figures are
          management-reported and subject to documentary verification; projected timelines, market
          expansion plans, and the 24–36-month target payback period represent management targets and
          are not guaranteed returns. Any investment participation is subject to independent due
          diligence, agreed valuation, applicable laws, and execution of definitive legal
          agreements.
        </div>
      </div>
    </section>
  );
}
