import { useState } from "react";
import type { YearResult } from "../types";
import { formatCurrency } from "../formatters";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "./ui/table";
import { ChevronRight, TableIcon } from "lucide-react";

interface YearTableProps {
  yearResults: YearResult[];
}

export function YearTable({ yearResults }: YearTableProps) {
  const [open, setOpen] = useState(true);

  return (
    <Card>
      <CardHeader className="pb-0">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 w-full"
        >
          <TableIcon className="h-5 w-5 text-gray-400" />
          <CardTitle className="font-reckless font-light tracking-tight text-xl flex-1 text-left">
            Year-by-year comparison
          </CardTitle>
          <ChevronRight
            className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${open ? "rotate-90" : ""}`}
          />
        </button>
      </CardHeader>
      {open && (
        <CardContent className="pt-4">
          <div className="overflow-x-auto -mx-6 px-6">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead className="sticky left-0 bg-gray-50 z-10 min-w-[50px]">Yr</TableHead>
                  <TableHead className="min-w-[100px] text-brand-700">Mortgage P&I</TableHead>
                  <TableHead className="min-w-[100px] text-brand-700">Interest</TableHead>
                  <TableHead className="min-w-[100px] text-brand-700">Prop. tax</TableHead>
                  <TableHead className="min-w-[100px] text-brand-700">Ins+maint+HOA</TableHead>
                  <TableHead className="min-w-[100px] text-brand-700">Car costs</TableHead>
                  <TableHead className="min-w-[100px] text-brand-700">Total gross</TableHead>
                  <TableHead className="min-w-[100px] text-brand-700">Tax savings</TableHead>
                  <TableHead className="min-w-[100px] text-brand-700">Net buy cost</TableHead>
                  <TableHead className="min-w-[110px] text-brand-700">Home value</TableHead>
                  <TableHead className="min-w-[110px] text-brand-700">Balance</TableHead>
                  <TableHead className="min-w-[110px] text-brand-700">Equity (sell)</TableHead>
                  <TableHead className="min-w-[110px] text-brand-700">Buyer NW</TableHead>
                  <TableHead className="min-w-[100px] text-error-700">Rent + ins</TableHead>
                  <TableHead className="min-w-[100px] text-error-700">Rent office sav.</TableHead>
                  <TableHead className="min-w-[100px] text-error-700">Rent car</TableHead>
                  <TableHead className="min-w-[100px] text-error-700">Net rent cost</TableHead>
                  <TableHead className="min-w-[110px] text-error-700">Renter NW</TableHead>
                  <TableHead className="min-w-[110px]">Rent adv.</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {yearResults.map((r) => (
                  <TableRow key={r.year} className="even:bg-gray-25">
                    <TableCell className="sticky left-0 bg-white even:bg-gray-25 z-10 font-medium">{r.year}</TableCell>
                    <TableCell>{formatCurrency(r.mortgagePI)}</TableCell>
                    <TableCell>{formatCurrency(r.interestPaid)}</TableCell>
                    <TableCell>{formatCurrency(r.propertyTax)}</TableCell>
                    <TableCell>{formatCurrency(r.insMaintHoa)}</TableCell>
                    <TableCell>{formatCurrency(r.carCosts)}</TableCell>
                    <TableCell>{formatCurrency(r.totalGrossBuy)}</TableCell>
                    <TableCell>{formatCurrency(r.totalTaxSavings)}</TableCell>
                    <TableCell>{formatCurrency(r.netBuyCost)}</TableCell>
                    <TableCell>{formatCurrency(r.homeValue)}</TableCell>
                    <TableCell>{formatCurrency(r.principalBalance)}</TableCell>
                    <TableCell>{formatCurrency(r.homeEquityAfterSell)}</TableCell>
                    <TableCell className="font-medium">{formatCurrency(r.buyerNetWorth)}</TableCell>
                    <TableCell>{formatCurrency(r.totalRentInsurance)}</TableCell>
                    <TableCell>{formatCurrency(r.rentOfficeSavings)}</TableCell>
                    <TableCell>{formatCurrency(r.rentCarCosts)}</TableCell>
                    <TableCell>{formatCurrency(r.netRentCost)}</TableCell>
                    <TableCell className="font-medium">{formatCurrency(r.renterNetWorth)}</TableCell>
                    <TableCell className={`font-semibold ${r.rentAdvantage < 0 ? "text-brand-700" : "text-success-700"}`}>
                      {formatCurrency(r.rentAdvantage)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      )}
    </Card>
  );
}
