import type { ComponentType } from "react";
import { CoverSlide } from "./slides/cover";
import { ProblemSlide } from "./slides/problem";
import { SolutionSlide } from "./slides/solution";
import { ExampleSlide } from "./slides/example";
import { ProductSlide } from "./slides/product";
import { CustomersSlide } from "./slides/customers";
import { CompareSlide } from "./slides/compare";
import { LandscapeSlide } from "./slides/landscape";
import { WedgeSlide } from "./slides/wedge";
import { PricingSlide } from "./slides/pricing";
import { RoadmapSlide } from "./slides/roadmap";
import { FundingSlide } from "./slides/funding";
import { VisionSlide } from "./slides/vision";

export type SlideDef = {
  id: string;
  number: string;
  title: string;
  takeaway: string;
  Component: ComponentType;
};

export const SLIDES: SlideDef[] = [
  {
    id: "cover",
    number: "01",
    title: "Cover",
    takeaway: "Catch document errors before they become logistics problems.",
    Component: CoverSlide,
  },
  {
    id: "problem",
    number: "02",
    title: "The Problem",
    takeaway: "The problem is consistency across documents, not missing information.",
    Component: ProblemSlide,
  },
  {
    id: "solution",
    number: "03",
    title: "The Solution",
    takeaway: "AI catches potential issues. Humans make the final decisions.",
    Component: SolutionSlide,
  },
  {
    id: "example",
    number: "04",
    title: "Product Example",
    takeaway: "See the problem in seconds.",
    Component: ExampleSlide,
  },
  {
    id: "product",
    number: "05",
    title: "How It Works",
    takeaway: "From documents to an actionable verification report.",
    Component: ProductSlide,
  },
  {
    id: "customers",
    number: "06",
    title: "Target Customers",
    takeaway: "Built for businesses handling logistics paperwork every day.",
    Component: CustomersSlide,
  },
  {
    id: "compare",
    number: "07",
    title: "Today vs LogiAI",
    takeaway: "Replace repetitive checking with intelligent verification.",
    Component: CompareSlide,
  },
  {
    id: "landscape",
    number: "08",
    title: "Competitive Landscape",
    takeaway: "We are not building another logistics ERP.",
    Component: LandscapeSlide,
  },
  {
    id: "wedge",
    number: "09",
    title: "Differentiation",
    takeaway: "Focused, human-in-the-loop, and expandable.",
    Component: WedgeSlide,
  },
  {
    id: "pricing",
    number: "10",
    title: "Business Model",
    takeaway: "SaaS that scales with document usage.",
    Component: PricingSlide,
  },
  {
    id: "roadmap",
    number: "11",
    title: "Validation + Roadmap",
    takeaway: "Build evidence before scaling.",
    Component: RoadmapSlide,
  },
  {
    id: "funding",
    number: "12",
    title: "Funding Ask",
    takeaway: "₹10 lakh to turn the MVP into a validated product.",
    Component: FundingSlide,
  },
  {
    id: "vision",
    number: "13",
    title: "Vision",
    takeaway: "Before a shipment moves, its documents should make sense.",
    Component: VisionSlide,
  },
];
