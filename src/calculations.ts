import type { Inputs, CalculatedValues, YearResult } from "./types";

export function calculateDerived(inputs: Inputs): CalculatedValues {
  const combinedRentIncome = inputs.rentPartner1Income + inputs.rentPartner2Income;
  const combinedBuyIncome = inputs.buyPartner1Income + inputs.buyPartner2Income;
  const loanAmount = inputs.homePurchasePrice * (1 - inputs.downPaymentPercent);
  const downPayment = inputs.homePurchasePrice * inputs.downPaymentPercent;

  const r = inputs.mortgageRate / 12;
  const n = inputs.mortgageTerm * 12;
  const monthlyMortgage = loanAmount * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const annualMortgagePayment = Math.round(monthlyMortgage * 12);

  const closingCosts = inputs.homePurchasePrice * inputs.closingCostPercent;
  const totalUpfront = downPayment + closingCosts;

  const rentCarLoanAmount = inputs.rentCarPrice - inputs.rentCarDownPayment;
  const rcr = inputs.rentCarLoanRate / 12;
  const rcn = inputs.rentCarLoanTerm;
  const rentMonthlyCarPayment = rcr > 0
    ? rentCarLoanAmount * (rcr * Math.pow(1 + rcr, rcn)) / (Math.pow(1 + rcr, rcn) - 1)
    : rentCarLoanAmount / rcn;

  const buyCarLoanAmount = inputs.buyCarPrice - inputs.buyCarDownPayment;
  const cr = inputs.buyCarLoanRate / 12;
  const cn = inputs.buyCarLoanTerm;
  const buyMonthlyCarPayment = cr > 0
    ? buyCarLoanAmount * (cr * Math.pow(1 + cr, cn)) / (Math.pow(1 + cr, cn) - 1)
    : buyCarLoanAmount / cn;

  const annualDepreciation =
    (inputs.homePurchasePrice * inputs.buildingPercent * inputs.buyOfficePercent) /
    inputs.depreciationYears;

  const deductibleInterestFraction = Math.min(1, inputs.mortgageInterestLimit / loanAmount);

  const upfrontMortgageFee = loanAmount * inputs.upfrontMortgageFeePercent;

  const effectiveYear1Investment = inputs.buyInitialInvestment - downPayment - closingCosts - upfrontMortgageFee;

  return {
    combinedRentIncome,
    combinedBuyIncome,
    loanAmount,
    monthlyMortgage,
    annualMortgagePayment,
    closingCosts,
    downPayment,
    totalUpfront,
    rentCarLoanAmount,
    rentMonthlyCarPayment,
    buyCarLoanAmount,
    buyMonthlyCarPayment,
    annualDepreciation,
    deductibleInterestFraction,
    upfrontMortgageFee,
    effectiveYear1Investment,
  };
}

function buildAmortization(
  loanAmount: number,
  monthlyRate: number,
  annualPayment: number,
  years: number
): { interestByYear: number[]; balanceByYear: number[] } {
  const monthlyPayment = annualPayment / 12;
  let balance = loanAmount;
  const interestByYear: number[] = [];
  const balanceByYear: number[] = [];

  for (let yr = 0; yr < years; yr++) {
    let yearInterest = 0;
    for (let m = 0; m < 12; m++) {
      const mi = balance * monthlyRate;
      yearInterest += mi;
      balance -= monthlyPayment - mi;
    }
    interestByYear.push(Math.round(yearInterest));
    balanceByYear.push(Math.max(0, Math.round(balance)));
  }

  return { interestByYear, balanceByYear };
}

interface CarParams {
  carLoanTerm: number;
  carReplaceInterval: number;
  carInsurance: number;
  carGas: number;
  carMaintenance: number;
}

function calculateCarCosts(
  year: number,
  inflation: number,
  params: CarParams,
  monthlyCarPayment: number
): number {
  const cycleYear = ((year - 1) % params.carReplaceInterval) + 1;
  const loanYears = Math.ceil(params.carLoanTerm / 12);
  const hasLoan = cycleYear <= loanYears;

  const inflationFactor = Math.pow(1 + inflation, year - 1);
  const monthlyOps = (params.carInsurance + params.carGas + params.carMaintenance) * inflationFactor;

  const annualPayment = hasLoan ? monthlyCarPayment * 12 : 0;
  return Math.round(annualPayment + monthlyOps * 12);
}

export function calculateAll(inputs: Inputs): {
  derived: CalculatedValues;
  yearResults: YearResult[];
} {
  const derived = calculateDerived(inputs);
  const monthlyRate = inputs.mortgageRate / 12;
  const amort = buildAmortization(
    derived.loanAmount,
    monthlyRate,
    derived.annualMortgagePayment,
    inputs.analysisPeriod
  );

  const yearResults: YearResult[] = [];

  let renterPortfolio = inputs.rentInitialInvestment;
  let renterBasis = inputs.rentInitialInvestment;
  let buyerPortfolio = derived.effectiveYear1Investment;
  let buyerBasis = derived.effectiveYear1Investment;
  let cumulativeNetRent = 0;
  let cumulativeNetBuy = 0;
  let cumulativeDepreciation = 0;

  for (let yr = 1; yr <= inputs.analysisPeriod; yr++) {
    // --- RENTING ---
    const rentInflation = Math.pow(1 + inputs.annualRentIncrease, yr - 1);
    const annualRent = inputs.monthlyRent * 12 * rentInflation;
    const annualRentersIns = inputs.rentersInsurance * 12 * rentInflation;
    const totalRentInsurance = Math.round(annualRent + annualRentersIns);

    const rentCarCosts = calculateCarCosts(yr, inputs.annualInflation, {
      carLoanTerm: inputs.rentCarLoanTerm,
      carReplaceInterval: inputs.rentCarReplaceInterval,
      carInsurance: inputs.rentCarInsurance,
      carGas: inputs.rentCarGas,
      carMaintenance: inputs.rentCarMaintenance,
    }, derived.rentMonthlyCarPayment);

    const rentHasLLC = inputs.rentPartner1LLC || inputs.rentPartner2LLC;
    const rentOfficeSavings = rentHasLLC
      ? Math.round(inputs.rentOfficePercent * totalRentInsurance * inputs.federalTaxRate)
      : 0;
    const netRentCost = totalRentInsurance + rentCarCosts - rentOfficeSavings;

    const rentSavings = derived.combinedRentIncome * inputs.annualSavingsRate * Math.pow(1 + inputs.annualInflation, yr - 1);
    renterPortfolio = renterPortfolio * (1 + inputs.annualStockReturn) + rentSavings * (1 + inputs.annualStockReturn / 2);
    renterBasis += rentSavings * (1 + inputs.annualInflation);
    const renterGains = Math.max(0, renterPortfolio - renterBasis);
    const renterPortfolioAfterTax = Math.round(renterPortfolio - renterGains * inputs.capitalGainsTaxRate);

    cumulativeNetRent += netRentCost;

    // --- BUYING ---
    const homeValue = Math.round(inputs.homePurchasePrice * Math.pow(1 + inputs.homeAppreciation, yr));
    const interestPaid = amort.interestByYear[yr - 1];
    const principalBalance = amort.balanceByYear[yr - 1];
    const propertyTax = Math.round(homeValue * inputs.propertyTaxRate);

    const insurance = Math.round(homeValue * inputs.insuranceRatePercent);
    const maintenance = Math.round(homeValue * inputs.maintenancePercent);
    const hoaInflated = Math.round(inputs.hoaMonthly * 12 * Math.pow(1 + inputs.annualInflation, yr - 1));
    const insMaintHoa = insurance + maintenance + hoaInflated;

    const carCosts = calculateCarCosts(yr, inputs.annualInflation, {
      carLoanTerm: inputs.buyCarLoanTerm,
      carReplaceInterval: inputs.buyCarReplaceInterval,
      carInsurance: inputs.buyCarInsurance,
      carGas: inputs.buyCarGas,
      carMaintenance: inputs.buyCarMaintenance,
    }, derived.buyMonthlyCarPayment);

    const upfrontFee = yr === 1 ? Math.round(derived.upfrontMortgageFee) : 0;
    const totalGrossBuy = derived.annualMortgagePayment + propertyTax + insMaintHoa + carCosts + upfrontFee;

    const buyHasLLC = inputs.buyPartner1LLC || inputs.buyPartner2LLC;
    const officeBase = derived.annualMortgagePayment + propertyTax + insMaintHoa + derived.annualDepreciation;
    const buyOfficeSavings = buyHasLLC
      ? Math.round(inputs.buyOfficePercent * officeBase * inputs.federalTaxRate)
      : 0;

    const deductibleInterest = interestPaid * derived.deductibleInterestFraction;
    const saltDeduction = Math.min(propertyTax, inputs.saltCap);
    const inflatedStdDeduction = inputs.standardDeduction * Math.pow(1 + inputs.annualInflation, yr - 1);
    const totalItemized = deductibleInterest * (1 - inputs.buyOfficePercent) + saltDeduction + derived.annualDepreciation;
    const itemizedSavings = Math.round(Math.max(0, totalItemized - inflatedStdDeduction) * inputs.federalTaxRate);

    const totalTaxSavings = buyOfficeSavings + itemizedSavings;
    const netBuyCost = totalGrossBuy - totalTaxSavings;

    cumulativeDepreciation += derived.annualDepreciation;
    const depreciationRecapture = Math.round(cumulativeDepreciation * inputs.depreciationRecaptureRate);
    const homeEquityAfterSell = Math.round(
      homeValue * (1 - inputs.sellingCostPercent) - principalBalance - depreciationRecapture
    );

    cumulativeNetBuy += netBuyCost;

    if (yr === 1) {
      buyerPortfolio = buyerPortfolio * (1 + inputs.annualStockReturn);
    } else {
      const buySavings = derived.combinedBuyIncome * inputs.annualSavingsRate * Math.pow(1 + inputs.annualInflation, yr - 1);
      buyerPortfolio = buyerPortfolio * (1 + inputs.annualStockReturn) + buySavings * (1 + inputs.annualStockReturn / 2);
      buyerBasis += buySavings;
    }
    const buyerGains = Math.max(0, buyerPortfolio - buyerBasis);
    const buyerPortfolioAfterTax = Math.round(buyerPortfolio - buyerGains * inputs.capitalGainsTaxRate);

    const buyerNetWorth = homeEquityAfterSell + buyerPortfolioAfterTax;
    const renterNetWorth = renterPortfolioAfterTax;
    const rentAdvantage = renterNetWorth - buyerNetWorth;

    const monthlySavingsVsBuying = Math.round((netBuyCost - netRentCost) / 12);

    yearResults.push({
      year: yr,
      totalRentInsurance,
      rentOfficeSavings,
      rentCarCosts,
      netRentCost,
      monthlySavingsVsBuying,
      renterPortfolio: Math.round(renterPortfolio),
      renterPortfolioAfterTax,
      cumulativeNetRent,
      renterNetWorth,
      mortgagePI: derived.annualMortgagePayment,
      interestPaid,
      propertyTax,
      insMaintHoa,
      carCosts,
      totalGrossBuy,
      buyOfficeSavings,
      itemizedSavings,
      totalTaxSavings,
      netBuyCost,
      homeValue,
      principalBalance,
      homeEquityAfterSell,
      cumulativeNetBuy,
      buyerPortfolio: Math.round(buyerPortfolio),
      buyerPortfolioAfterTax,
      buyerNetWorth,
      rentAdvantage,
    });
  }

  return { derived, yearResults };
}
