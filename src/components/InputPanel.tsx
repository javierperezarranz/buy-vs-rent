import { useState } from "react";
import type { Inputs } from "../types";
import { InputField } from "./InputField";
import { KeyVariables } from "./KeyVariables";
import { Card, CardContent } from "./ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import { ChevronRight } from "lucide-react";
import { Label } from "./ui/label";

interface ToggleFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
}

function ToggleField({ label, value, onChange }: ToggleFieldProps) {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        checked={!!value}
        onChange={(e) => onChange(e.target.checked ? 1 : 0)}
        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
      />
      <Label className="text-sm text-gray-600 cursor-pointer">{label}</Label>
    </label>
  );
}

interface InputPanelProps {
  inputs: Inputs;
  onUpdate: (field: keyof Inputs, value: number) => void;
}

interface SectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function Section({ title, children, defaultOpen = false }: SectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-gray-100 last:border-b-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-25 transition-colors"
      >
        {title}
        <ChevronRight
          className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${open ? "rotate-90" : ""}`}
        />
      </button>
      {open && <div className="px-6 pb-4 grid grid-cols-2 gap-3">{children}</div>}
    </div>
  );
}

const INFO: Partial<Record<keyof Inputs, string>> = {
  analysisPeriod: "How many years to project. Longer periods favor buying because of home equity compounding.",
  annualInflation: "General inflation applied to rent increases, maintenance, insurance, and savings growth.",
  annualStockReturn: "Expected annualized return on stock market investments before taxes. Historical S&P 500 average is ~10%.",
  annualRentIncrease: "Annual percentage increase in rent. Typically tracks or slightly exceeds inflation.",
  rentPartner1Income: "Gross annual income for partner 1 in the renting scenario. Used for savings rate and office deductions.",
  rentPartner2Income: "Gross annual income for partner 2 in the renting scenario.",
  rentOfficePercent: "Percentage of rent deductible as a home office expense. Requires LLC ownership.",
  monthlyRent: "Monthly base rent payment, before renter's insurance.",
  rentersInsurance: "Monthly renter's insurance premium. Typically $15-$40/month.",
  rentInitialInvestment: "Starting stock portfolio balance in the renting scenario.",
  buyPartner1Income: "Gross annual income for partner 1 in the buying scenario.",
  buyPartner2Income: "Gross annual income for partner 2 in the buying scenario.",
  buyOfficePercent: "Percentage of home costs deductible as a home office expense. Requires LLC ownership.",
  downPaymentPercent: "Down payment as a percentage of home price. Less than 20% usually requires PMI.",
  mortgageRate: "Annual mortgage interest rate. Check current rates for your area and credit score.",
  mortgageTerm: "Loan duration in years. 30-year is most common; 15-year has lower rates but higher payments.",
  propertyTaxRate: "Annual property tax as a percentage of assessed home value. Varies widely by location.",
  homeownersInsurance: "Annual homeowner's insurance premium. Depends on location, home value, and coverage.",
  insuranceRatePercent: "Alternative insurance calculation as a percentage of current home value.",
  maintenancePercent: "Annual maintenance budget as a percentage of home value. 1% is a common rule of thumb.",
  closingCostPercent: "One-time buyer closing costs (title, appraisal, origination fees) as % of purchase price.",
  sellingCostPercent: "Costs when selling (agent commissions, transfer taxes, repairs) as % of sale price. Typically 6-8%.",
  hoaMonthly: "Monthly HOA or condo association fee. Common for condos and planned communities.",
  buyInitialInvestment: "Starting stock portfolio balance in the buying scenario. Down payment + closing costs are subtracted.",
  federalTaxRate: "Marginal federal income tax rate. Used to calculate tax savings from deductions.",
  capitalGainsTaxRate: "Long-term capital gains tax rate applied when liquidating stock portfolio.",
  standardDeduction: "MFJ standard deduction. Itemizing only helps when mortgage interest + SALT exceeds this.",
  saltCap: "State and local tax deduction cap ($10,000 for MFJ). Limits property tax deduction.",
  mortgageInterestLimit: "Maximum loan balance eligible for mortgage interest deduction ($750k for post-2017 loans).",
  buildingPercent: "Percentage of home value attributable to the building (not land). Used for depreciation.",
  depreciationYears: "IRS depreciation schedule for the office portion. 39 years for commercial use.",
  depreciationRecaptureRate: "Tax rate on accumulated depreciation when selling. Currently 25%.",
};

export function InputPanel({ inputs, onUpdate }: InputPanelProps) {
  const u = (field: keyof Inputs) => (value: number) => onUpdate(field, value);
  const i = (field: keyof Inputs) => INFO[field];

  return (
    <>
      <Card className="shadow-sm">
        <CardContent className="p-0">
          <Section title="General" defaultOpen>
            <InputField label="Analysis period" value={inputs.analysisPeriod} onChange={u("analysisPeriod")} type="years" min={1} max={50} info={i("analysisPeriod")} />
            <InputField label="Annual inflation" value={inputs.annualInflation} onChange={u("annualInflation")} type="percent" info={i("annualInflation")} />
            <InputField label="Stock market return" value={inputs.annualStockReturn} onChange={u("annualStockReturn")} type="percent" info={i("annualStockReturn")} />
            <InputField label="Annual rent increase" value={inputs.annualRentIncrease} onChange={u("annualRentIncrease")} type="percent" info={i("annualRentIncrease")} />
          </Section>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardContent className="p-0">
          <Tabs defaultValue="buy">
            <div className="px-3 pt-3">
              <TabsList>
                <TabsTrigger value="buy">Buy</TabsTrigger>
                <TabsTrigger value="rent">Rent</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="buy">
              <div className="px-6 py-4 border-b border-gray-100">
                <KeyVariables inputs={inputs} onUpdate={onUpdate} />
              </div>
              <Section title="Income & office">
                <InputField label="Partner 1 income" value={inputs.buyPartner1Income} onChange={u("buyPartner1Income")} type="currency" info={i("buyPartner1Income")} />
                <InputField label="Partner 2 income" value={inputs.buyPartner2Income} onChange={u("buyPartner2Income")} type="currency" info={i("buyPartner2Income")} />
                <div className="col-span-2 flex gap-4">
                  <ToggleField label="Partner 1 LLC" value={inputs.buyPartner1LLC} onChange={u("buyPartner1LLC")} />
                  <ToggleField label="Partner 2 LLC" value={inputs.buyPartner2LLC} onChange={u("buyPartner2LLC")} />
                </div>
                <InputField label="Home office %" value={inputs.buyOfficePercent} onChange={u("buyOfficePercent")} type="percent" info={i("buyOfficePercent")} />
              </Section>

              <Section title="Home">
                <InputField label="Down payment %" value={inputs.downPaymentPercent} onChange={u("downPaymentPercent")} type="percent" info={i("downPaymentPercent")} />
                <InputField label="Mortgage interest rate" value={inputs.mortgageRate} onChange={u("mortgageRate")} type="percent" info={i("mortgageRate")} />
                <InputField label="Mortgage term" value={inputs.mortgageTerm} onChange={u("mortgageTerm")} type="years" info={i("mortgageTerm")} />
                <InputField label="Property tax rate" value={inputs.propertyTaxRate} onChange={u("propertyTaxRate")} type="percent" info={i("propertyTaxRate")} />
                <InputField label="Homeowner's insurance (annual)" value={inputs.homeownersInsurance} onChange={u("homeownersInsurance")} type="currency" step={100} info={i("homeownersInsurance")} />
                <InputField label="Insurance rate (% of value)" value={inputs.insuranceRatePercent} onChange={u("insuranceRatePercent")} type="percent" info={i("insuranceRatePercent")} />
                <InputField label="Annual maintenance (% of value)" value={inputs.maintenancePercent} onChange={u("maintenancePercent")} type="percent" info={i("maintenancePercent")} />
                <InputField label="Closing costs (% of price)" value={inputs.closingCostPercent} onChange={u("closingCostPercent")} type="percent" info={i("closingCostPercent")} />
                <InputField label="Selling costs (% of sale)" value={inputs.sellingCostPercent} onChange={u("sellingCostPercent")} type="percent" info={i("sellingCostPercent")} />
                <InputField label="HOA / condo fee (monthly)" value={inputs.hoaMonthly} onChange={u("hoaMonthly")} type="currency" step={50} info={i("hoaMonthly")} />
              </Section>

              <Section title="Stock investment">
                <InputField label="Initial stock investment" value={inputs.buyInitialInvestment} onChange={u("buyInitialInvestment")} type="currency" info={i("buyInitialInvestment")} />
              </Section>

              <Section title="Car">
                <InputField label="Car purchase price" value={inputs.buyCarPrice} onChange={u("buyCarPrice")} type="currency" step={1000} />
                <InputField label="Car down payment" value={inputs.buyCarDownPayment} onChange={u("buyCarDownPayment")} type="currency" step={500} />
                <InputField label="Car loan rate" value={inputs.buyCarLoanRate} onChange={u("buyCarLoanRate")} type="percent" />
                <InputField label="Car loan term" value={inputs.buyCarLoanTerm} onChange={u("buyCarLoanTerm")} type="months" />
                <InputField label="Car insurance (monthly)" value={inputs.buyCarInsurance} onChange={u("buyCarInsurance")} type="currency" step={25} />
                <InputField label="Gas (monthly)" value={inputs.buyCarGas} onChange={u("buyCarGas")} type="currency" step={25} />
                <InputField label="Car maintenance (monthly)" value={inputs.buyCarMaintenance} onChange={u("buyCarMaintenance")} type="currency" step={10} />
                <InputField label="Car replacement interval" value={inputs.buyCarReplaceInterval} onChange={u("buyCarReplaceInterval")} type="years" />
              </Section>
            </TabsContent>

            <TabsContent value="rent">
              <Section title="Income & office">
                <InputField label="Partner 1 income" value={inputs.rentPartner1Income} onChange={u("rentPartner1Income")} type="currency" info={i("rentPartner1Income")} />
                <InputField label="Partner 2 income" value={inputs.rentPartner2Income} onChange={u("rentPartner2Income")} type="currency" info={i("rentPartner2Income")} />
                <div className="col-span-2 flex gap-4">
                  <ToggleField label="Partner 1 LLC" value={inputs.rentPartner1LLC} onChange={u("rentPartner1LLC")} />
                  <ToggleField label="Partner 2 LLC" value={inputs.rentPartner2LLC} onChange={u("rentPartner2LLC")} />
                </div>
                <InputField label="Home office %" value={inputs.rentOfficePercent} onChange={u("rentOfficePercent")} type="percent" info={i("rentOfficePercent")} />
              </Section>

              <Section title="Housing & investment">
                <InputField label="Monthly rent" value={inputs.monthlyRent} onChange={u("monthlyRent")} type="currency" step={100} info={i("monthlyRent")} />
                <InputField label="Renter's insurance (monthly)" value={inputs.rentersInsurance} onChange={u("rentersInsurance")} type="currency" step={5} info={i("rentersInsurance")} />
                <InputField label="Initial stock investment" value={inputs.rentInitialInvestment} onChange={u("rentInitialInvestment")} type="currency" info={i("rentInitialInvestment")} />
              </Section>

              <Section title="Car">
                <InputField label="Car purchase price" value={inputs.rentCarPrice} onChange={u("rentCarPrice")} type="currency" step={1000} />
                <InputField label="Car down payment" value={inputs.rentCarDownPayment} onChange={u("rentCarDownPayment")} type="currency" step={500} />
                <InputField label="Car loan rate" value={inputs.rentCarLoanRate} onChange={u("rentCarLoanRate")} type="percent" />
                <InputField label="Car loan term" value={inputs.rentCarLoanTerm} onChange={u("rentCarLoanTerm")} type="months" />
                <InputField label="Car insurance (monthly)" value={inputs.rentCarInsurance} onChange={u("rentCarInsurance")} type="currency" step={25} />
                <InputField label="Gas (monthly)" value={inputs.rentCarGas} onChange={u("rentCarGas")} type="currency" step={25} />
                <InputField label="Car maintenance (monthly)" value={inputs.rentCarMaintenance} onChange={u("rentCarMaintenance")} type="currency" step={10} />
                <InputField label="Car replacement interval" value={inputs.rentCarReplaceInterval} onChange={u("rentCarReplaceInterval")} type="years" />
              </Section>
            </TabsContent>
          </Tabs>

          <Section title="Tax parameters (MFJ)">
            <InputField label="Federal marginal tax rate" value={inputs.federalTaxRate} onChange={u("federalTaxRate")} type="percent" info={i("federalTaxRate")} />
            <InputField label="Capital gains tax rate" value={inputs.capitalGainsTaxRate} onChange={u("capitalGainsTaxRate")} type="percent" info={i("capitalGainsTaxRate")} />
            <InputField label="Standard deduction" value={inputs.standardDeduction} onChange={u("standardDeduction")} type="currency" step={100} info={i("standardDeduction")} />
            <InputField label="SALT deduction cap" value={inputs.saltCap} onChange={u("saltCap")} type="currency" step={1000} info={i("saltCap")} />
            <InputField label="Mortgage interest limit" value={inputs.mortgageInterestLimit} onChange={u("mortgageInterestLimit")} type="currency" info={i("mortgageInterestLimit")} />
            <InputField label="Building % of home value" value={inputs.buildingPercent} onChange={u("buildingPercent")} type="percent" info={i("buildingPercent")} />
            <InputField label="Office depreciation (years)" value={inputs.depreciationYears} onChange={u("depreciationYears")} type="years" info={i("depreciationYears")} />
            <InputField label="Depreciation recapture rate" value={inputs.depreciationRecaptureRate} onChange={u("depreciationRecaptureRate")} type="percent" info={i("depreciationRecaptureRate")} />
          </Section>
        </CardContent>
      </Card>
    </>
  );
}
