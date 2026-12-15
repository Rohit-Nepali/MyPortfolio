export type PortfolioSection = {
  id: 'home' | 'about' | 'work' | 'contact';
  anchorId: string;
  navigationLabel: string;
};

export type ProjectDestination = {
  id: string;
  name: string;
  category: string;
  focus: string;
  description: string;
  stack: string[];
  illustration: string;
  illustrationAlt: string;
  illustrationWidth: number;
  illustrationHeight: number;
};
