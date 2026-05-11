export interface Inputs {
  analysisPeriod: number;
  annualInflation: number;
  annualStockReturn: number;
  annualRentIncrease: number;

  rentPartner1Income: number;
  rentPartner2Income: number;
  rentOfficePercent: number;

  monthlyRent: number;
  rentersInsurance: number;
  rentInitialInvestment: number;

  buyPartner1Income: number;
  buyPartner2Income: number;
  buyOfficePercent: number;

  homePurchasePrice: number;
  downPaymentPercent: number;
  mortgageRate: number;
  mortgageTerm: number;
  homeAppreciation: number;
  propertyTaxRate: number;
  homeownersInsurance: number;
  maintenancePercent: number;
  closingCostPercent: number;
  sellingCostPercent: number;
  hoaMonthly: number;

  buyInitialInvestment: number;

  rentPartner1LLC: number;
  rentPartner2LLC: number;
  buyPartner1LLC: number;
  buyPartner2LLC: number;

  rentCarPrice: number;
  rentCarDownPayment: number;
  rentCarLoanRate: number;
  rentCarLoanTerm: number;
  rentCarInsurance: number;
  rentCarGas: number;
  rentCarMaintenance: number;
  rentCarReplaceInterval: number;

  buyCarPrice: number;
  buyCarDownPayment: number;
  buyCarLoanRate: number;
  buyCarLoanTerm: number;
  buyCarInsurance: number;
  buyCarGas: number;
  buyCarMaintenance: number;
  buyCarReplaceInterval: number;

  federalTaxRate: number;
  capitalGainsTaxRate: number;
  standardDeduction: number;
  saltCap: number;
  mortgageInterestLimit: number;
  buildingPercent: number;
  depreciationYears: number;
  depreciationRecaptureRate: number;

  insuranceRatePercent: number;
  upfrontMortgageFeePercent: number;
  annualSavingsRate: number;
}

export interface CalculatedValues {
  combinedRentIncome: number;
  combinedBuyIncome: number;
  loanAmount: number;
  monthlyMortgage: number;
  annualMortgagePayment: number;
  closingCosts: number;
  downPayment: number;
  totalUpfront: number;
  rentCarLoanAmount: number;
  rentMonthlyCarPayment: number;
  buyCarLoanAmount: number;
  buyMonthlyCarPayment: number;
  annualDepreciation: number;
  deductibleInterestFraction: number;
  upfrontMortgageFee: number;
  effectiveYear1Investment: number;
}

export interface YearResult {
  year: number;
  totalRentInsurance: number;
  rentOfficeSavings: number;
  rentCarCosts: number;
  netRentCost: number;
  monthlySavingsVsBuying: number;
  renterPortfolio: number;
  renterPortfolioAfterTax: number;
  cumulativeNetRent: number;
  renterNetWorth: number;

  mortgagePI: number;
  interestPaid: number;
  propertyTax: number;
  insMaintHoa: number;
  carCosts: number;
  totalGrossBuy: number;
  buyOfficeSavings: number;
  itemizedSavings: number;
  totalTaxSavings: number;
  netBuyCost: number;
  homeValue: number;
  principalBalance: number;
  homeEquityAfterSell: number;
  cumulativeNetBuy: number;
  buyerPortfolio: number;
  buyerPortfolioAfterTax: number;
  buyerNetWorth: number;

  rentAdvantage: number;
}
