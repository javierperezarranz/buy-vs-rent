import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import type { YearResult } from "../types";
import { formatCompact, formatCurrency } from "../formatters";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";

interface NetWorthChartProps {
  yearResults: YearResult[];
}

export function NetWorthChart({ yearResults }: NetWorthChartProps) {
  const data = yearResults.map((r) => ({
    year: r.year,
    renter: r.renterNetWorth,
    buyer: r.buyerNetWorth,
  }));

  const crossoverYear = yearResults.find((r, i) => i > 0 && r.rentAdvantage < 0 && yearResults[i - 1].rentAdvantage >= 0)?.year;

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="font-reckless font-light tracking-tight text-xl">
          Net worth over time
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="renterGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F04438" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#F04438" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="buyerGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#235CA3" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#235CA3" stopOpacity={0} />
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
                  name === "renter" ? "Renter" : "Buyer",
                ]}
                labelFormatter={(label) => `Year ${label}`}
                contentStyle={{
                  borderRadius: "8px",
                  border: "1px solid #EAECF0",
                  fontFamily: '"Mabry Pro", system-ui',
                  fontSize: "13px",
                }}
              />
              {crossoverYear && (
                <ReferenceLine
                  x={crossoverYear}
                  stroke="#98A2B3"
                  strokeDasharray="4 4"
                  label={{ value: `Yr ${crossoverYear}`, position: "top", fontSize: 11, fill: "#667085" }}
                />
              )}
              <Area
                type="monotone"
                dataKey="buyer"
                stroke="#235CA3"
                strokeWidth={2}
                fill="url(#buyerGrad)"
                dot={false}
              />
              <Area
                type="monotone"
                dataKey="renter"
                stroke="#F04438"
                strokeWidth={2}
                fill="url(#renterGrad)"
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-center gap-6 mt-3 text-sm">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-brand-600" />
            <span className="text-gray-600">Buyer net worth</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-error-500" />
            <span className="text-gray-600">Renter net worth</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
