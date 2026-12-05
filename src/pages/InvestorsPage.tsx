import { InvestorHero } from '../components/investors/InvestorHero';
import { InvestorAbout } from '../components/investors/InvestorAbout';
import { InvestorPerformance } from '../components/investors/InvestorPerformance';
import { InvestorVision } from '../components/investors/InvestorVision';
import { InvestorFranchise } from '../components/investors/InvestorFranchise';
import { InvestorMarket } from '../components/investors/InvestorMarket';
import { InvestorOpportunity } from '../components/investors/InvestorOpportunity';
import { InvestorReturns } from '../components/investors/InvestorReturns';
import { InvestorWhy } from '../components/investors/InvestorWhy';
import { InvestorInquiryForm } from '../components/investors/InvestorInquiryForm';
import { InvestorFooterCTA } from '../components/investors/InvestorFooterCTA';

export function InvestorsPage() {
  return (
    <>
      <InvestorHero />
      <InvestorAbout />
      <InvestorPerformance />
      <InvestorVision />
      <InvestorFranchise />
      <InvestorMarket />
      <InvestorOpportunity />
      <InvestorReturns />
      <InvestorWhy />
      <InvestorInquiryForm />
      <InvestorFooterCTA />
    </>
  );
}
