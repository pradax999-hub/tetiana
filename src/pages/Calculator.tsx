import MortgageCalculator from "../components/mortgage/MortgageCalculator";

export default function Calculator() {
  return (
    <div className="page-enter pt-28 sm:pt-32 pb-20 md:pb-28 px-5 sm:px-8 md:px-12">
      <div className="max-w-[1280px] mx-auto">
        <MortgageCalculator />
      </div>
    </div>
  );
}
