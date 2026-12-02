import React from 'react';
import Deck from './components/Deck';
import { useDeck } from './hooks/useDeck';

// 11 Existing Core Slides (Preserved in Original Order)
import Slide01Title from './slides/Slide01Title';
import Slide02Problem from './slides/Slide02Problem';
import Slide03Solution from './slides/Slide03Solution';
import Slide04HowItWorks from './slides/Slide04HowItWorks';
import Slide05KeyBenefits from './slides/Slide05KeyBenefits';
import Slide06WhoItServes from './slides/Slide06WhoItServes';
import Slide07BusinessModel from './slides/Slide07BusinessModel';
import Slide08Proof from './slides/Slide08Proof';
import Slide09Alternatives from './slides/Slide09Alternatives';
import Slide10Team from './slides/Slide10Team';
import Slide11NextStep from './slides/Slide11NextStep';

// 4 New Investor Deck Slides
import SlideA1ProductProof from './slides/SlideA1ProductProof';
import SlideA2GtmRoadmap from './slides/SlideA2GtmRoadmap';
import SlideA3Financials from './slides/SlideA3Financials';
import SlideA4TheAsk from './slides/SlideA4TheAsk';
import SlideMarketOpportunity from './slides/SlideMarketOpportunity';

// 4 New Sales Deck Slides
import SlideB1ProjectProcurement from './slides/SlideB1ProjectProcurement';
import SlideB2HrNetwork from './slides/SlideB2HrNetwork';
import SlideB3UseCaseSecurity from './slides/SlideB3UseCaseSecurity';
import SlideB4OnboardingFaq from './slides/SlideB4OnboardingFaq';

const CORE_SLIDES = [
  Slide01Title,
  Slide02Problem,
  Slide03Solution,
  Slide04HowItWorks,
  Slide05KeyBenefits,
  Slide06WhoItServes,
  Slide07BusinessModel,
  Slide08Proof,
  Slide09Alternatives,
  Slide10Team,
  Slide11NextStep,
];

const COMPONENT_MAP = {
  Slide01Title,
  Slide02Problem,
  Slide03Solution,
  Slide04HowItWorks,
  Slide05KeyBenefits,
  Slide06WhoItServes,
  Slide07BusinessModel,
  Slide08Proof,
  Slide09Alternatives,
  Slide10Team,
  Slide11NextStep,
  SlideA1ProductProof,
  SlideA2GtmRoadmap,
  SlideA3Financials,
  SlideA4TheAsk,
  SlideMarketOpportunity,
  SlideB1ProjectProcurement,
  SlideB2HrNetwork,
  SlideB3UseCaseSecurity,
  SlideB4OnboardingFaq,
};

export default function App() {
  const deckControls = useDeck(CORE_SLIDES, COMPONENT_MAP);

  return (
    <div className="w-screen h-[100dvh] min-h-[100dvh] bg-white text-ink font-sans antialiased overflow-hidden selection:bg-brand selection:text-white">
      <Deck deckControls={deckControls} />
    </div>
  );
}
