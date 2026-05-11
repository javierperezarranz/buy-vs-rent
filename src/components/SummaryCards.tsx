import type { YearResult, CalculatedValues } from "../types";
import { formatCurrency, formatCompact } from "../formatters";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { TrendingUp, TrendingDown, Home, DollarSign } from "lucide-react";

interface SummaryCardsProps {
  yearResults: YearResult[];
  derived: CalculatedValues;
}

const MILESTONES = [5, 10, 15, 20, 25, 30];

export function SummaryCard({ yearResults, derived }: SummaryCardsProps) {
  const lastResult = yearResults[yearResults.length - 1];
  const buyingWinsOverall = lastResult && lastResult.rentAdvantage < 0;

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="font-reckless font-light tracking-tight text-xl flex items-center gap-2">
          {buyingWinsOverall ? (
            <Home className="h-5 w-5 text-brand-600" />
          ) : (
            <DollarSign className="h-5 w-5 text-success-600" />
          )}
          {buyingWinsOverall ? "Buying wins" : "Renting wins"} over {yearResults.length} years
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-md bg-gray-50 p-3">
            <p className="text-gray-500">Loan amount</p>
            <p className="text-lg font-semibold text-gray-900">{formatCurrency(derived.loanAmount)}</p>
          </div>
          <div className="rounded-md bg-gray-50 p-3">
            <p className="text-gray-500">Monthly mortgage (P&I)</p>
            <p className="text-lg font-semibold text-gray-900">{formatCurrency(Math.round(derived.monthlyMortgage))}</p>
          </div>
          <div className="rounded-md bg-gray-50 p-3">
            <p className="text-gray-500">Total upfront</p>
            <p className="text-lg font-semibold text-gray-900">{formatCurrency(derived.totalUpfront)}</p>
          </div>
          <div className="rounded-md bg-gray-50 p-3">
            <p className="text-gray-500">Monthly car payment</p>
            <p className="text-lg font-semibold text-gray-900">{formatCurrency(Math.round(derived.monthlyCarPayment))}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

interface MilestoneCardsProps {
  yearResults: YearResult[];
}

export function MilestoneCards({ yearResults }: MilestoneCardsProps) {
  const milestoneResults = MILESTONES
    .filter((y) => y <= yearResults.length)
    .map((y) => yearResults[y - 1]);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
      {milestoneResults.map((result) => {
        const buyWins = result.rentAdvantage < 0;
        const bg = buyWins ? "bg-brand-50" : "bg-success-50";
        const labelColor = buyWins ? "text-brand-600" : "text-success-600";
        const valueColor = buyWins ? "text-brand-900" : "text-success-900";
        const Icon = buyWins ? TrendingUp : TrendingDown;

        return (
          <div key={result.year} className={`rounded-lg p-4 ${bg}`}>
            <div className="flex items-center justify-between mb-2">
              <span className={`text-xs font-medium ${labelColor}`}>Year {result.year}</span>
              <Icon className={`h-4 w-4 ${labelColor}`} />
            </div>
            <div className="space-y-1">
              <div>
                <p className="text-xs text-gray-500">Buyer NW</p>
                <p className={`text-sm font-semibold ${valueColor}`}>{formatCompact(result.buyerNetWorth)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Renter NW</p>
                <p className={`text-sm font-semibold ${valueColor}`}>{formatCompact(result.renterNetWorth)}</p>
              </div>
              <div className="pt-1 border-t border-gray-200/50">
                <p className="text-xs text-gray-500">{buyWins ? "Buy advantage" : "Rent advantage"}</p>
                <p className={`text-sm font-bold ${valueColor}`}>
                  {formatCompact(Math.abs(result.rentAdvantage))}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
