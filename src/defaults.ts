import type { Inputs } from "./types";

export const DEFAULT_INPUTS: Inputs = {
  analysisPeriod: 30,
  annualInflation: 0.03,
  annualStockReturn: 0.10,
  annualRentIncrease: 0.04,

  rentPartner1Income: 100000,
  rentPartner2Income: 100000,
  rentOfficePercent: 0.12,

  monthlyRent: 3800,
  rentersInsurance: 30,
  rentInitialInvestment: 100000,

  buyPartner1Income: 233000,
  buyPartner2Income: 200000,
  buyOfficePercent: 0.25,

  homePurchasePrice: 500000,
  downPaymentPercent: 0.035,
  mortgageRate: 0.05875,
  mortgageTerm: 30,
  homeAppreciation: 0.07,
  propertyTaxRate: 0.011,
  homeownersInsurance: 2500,
  maintenancePercent: 0.01,
  closingCostPercent: 0.03,
  sellingCostPercent: 0.07,
  hoaMonthly: 0,

  buyInitialInvestment: 100000,

  rentPartner1LLC: 1,
  rentPartner2LLC: 1,
  buyPartner1LLC: 1,
  buyPartner2LLC: 1,

  rentCarPrice: 25000,
  rentCarDownPayment: 3000,
  rentCarLoanRate: 0.0525,
  rentCarLoanTerm: 60,
  rentCarInsurance: 350,
  rentCarGas: 150,
  rentCarMaintenance: 80,
  rentCarReplaceInterval: 8,

  buyCarPrice: 25000,
  buyCarDownPayment: 3000,
  buyCarLoanRate: 0.0525,
  buyCarLoanTerm: 60,
  buyCarInsurance: 350,
  buyCarGas: 150,
  buyCarMaintenance: 80,
  buyCarReplaceInterval: 8,

  federalTaxRate: 0.24,
  capitalGainsTaxRate: 0.15,
  standardDeduction: 32200,
  saltCap: 10000,
  mortgageInterestLimit: 750000,
  buildingPercent: 0.80,
  depreciationYears: 39,
  depreciationRecaptureRate: 0.25,

  insuranceRatePercent: 0.005,
  upfrontMortgageFeePercent: 0.15,
  annualSavingsRate: 0.20,
};
