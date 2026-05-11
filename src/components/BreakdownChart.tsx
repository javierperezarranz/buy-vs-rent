import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { YearResult } from "../types";
import { formatCompact, formatCurrency } from "../formatters";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";

interface BreakdownChartProps {
  yearResults: YearResult[];
}

export function BreakdownChart({ yearResults }: BreakdownChartProps) {
  const data = yearResults.map((r) => ({
    year: r.year,
    equity: Math.max(0, r.homeEquityAfterSell),
    stocks: r.buyerPortfolioAfterTax,
  }));

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="font-reckless font-light tracking-tight text-xl">
          Buyer wealth breakdown
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="equityGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#039855" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#039855" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="stocksGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#235CA3" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#235CA3" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#EAECF0" />
              <XAxis
                dataKey="year"
                tick={{ fontSize: 12, fill: "#667085" }}
                tickLine={false}
                axisLine={{ stroke: "#EAECF0" }}
              />
              <YAxis
                tickFormatter={(v) => formatCompact(v)}
                tick={{ fontSize: 12, fill: "#667085" }}
                tickLine={false}
                axisLine={false}
                width={65}
              />
              <Tooltip
                formatter={(value, name) => [
                  formatCurrency(Number(value)),
                  name === "equity" ? "Home equity" : "Stock portfolio",
                ]}
                labelFormatter={(label) => `Year ${label}`}
                contentStyle={{
                  borderRadius: "8px",
                  border: "1px solid #EAECF0",
                  fontFamily: '"Mabry Pro", system-ui',
                  fontSize: "13px",
                }}
              />
              <Area
                type="monotone"
                dataKey="equity"
                stackId="1"
                stroke="#039855"
                strokeWidth={2}
                fill="url(#equityGrad)"
              />
              <Area
                type="monotone"
                dataKey="stocks"
                stackId="1"
                stroke="#235CA3"
                strokeWidth={2}
                fill="url(#stocksGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-center gap-6 mt-3 text-sm">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-success-600" />
            <span className="text-gray-600">Home equity (after sell)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-brand-600" />
            <span className="text-gray-600">Stock portfolio (after CG tax)</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
