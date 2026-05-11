import { useState } from "react";
import type { Inputs } from "../types";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { MapPin, Key, Loader2 } from "lucide-react";

interface LocationLookupProps {
  onUpdate: (field: keyof Inputs, value: number) => void;
}

interface LocationEstimates {
  propertyTaxRate?: number;
  homeAppreciation?: number;
  insuranceRatePercent?: number;
  monthlyRent?: number;
  closingCostPercent?: number;
  sellingCostPercent?: number;
  annualRentIncrease?: number;
  homePurchasePrice?: number;
}

const FIELD_LABELS: Record<keyof LocationEstimates, string> = {
  homePurchasePrice: "Home purchase price",
  monthlyRent: "Monthly rent",
  propertyTaxRate: "Property tax rate",
  homeAppreciation: "Home appreciation",
  insuranceRatePercent: "Insurance rate",
  closingCostPercent: "Closing costs",
  sellingCostPercent: "Selling costs",
  annualRentIncrease: "Rent increase",
};

function formatValue(key: keyof LocationEstimates, value: number): string {
  if (key === "homePurchasePrice" || key === "monthlyRent") {
    return `$${value.toLocaleString()}`;
  }
  return `${(value * 100).toFixed(2)}%`;
}

export function LocationLookup({ onUpdate }: LocationLookupProps) {
  const [apiKey, setApiKey] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [estimates, setEstimates] = useState<LocationEstimates | null>(null);
  const [showKey, setShowKey] = useState(false);

  async function handleLookup() {
    if (!apiKey.trim() || !location.trim()) return;

    setLoading(true);
    setError(null);
    setEstimates(null);

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey.trim(),
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1024,
          messages: [
            {
              role: "user",
              content: `I'm using a buy-vs-rent calculator for the location: "${location}". Give me your best estimates for location-dependent variables. Respond ONLY with a JSON object (no markdown, no explanation) with these keys and numeric values:

{
  "homePurchasePrice": <median home price in dollars>,
  "monthlyRent": <median monthly rent for a comparable home in dollars>,
  "propertyTaxRate": <effective property tax rate as a decimal, e.g. 0.011>,
  "homeAppreciation": <expected annual home appreciation as a decimal, e.g. 0.04>,
  "insuranceRatePercent": <homeowner's insurance as a percentage of home value, e.g. 0.005>,
  "closingCostPercent": <buyer closing costs as a percentage of home price, e.g. 0.03>,
  "sellingCostPercent": <selling costs as a percentage of sale price, e.g. 0.07>,
  "annualRentIncrease": <expected annual rent increase as a decimal, e.g. 0.04>
}

Use current 2025 data and local market knowledge. Only respond with valid JSON.`,
            },
          ],
        }),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.error?.message || `API error: ${response.status}`);
      }

      const data = await response.json();
      const text = data.content[0]?.text || "";
      const parsed: LocationEstimates = JSON.parse(text);
      setEstimates(parsed);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to get estimates");
    } finally {
      setLoading(false);
    }
  }

  function applyEstimates() {
    if (!estimates) return;
    for (const [key, value] of Object.entries(estimates)) {
      if (typeof value === "number") {
        onUpdate(key as keyof Inputs, value);
      }
    }
    setEstimates(null);
    setLocation("");
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 space-y-3 shadow-sm">
      <h3 className="text-sm font-medium text-gray-900 flex items-center gap-1.5">
        <MapPin className="h-4 w-4" />
        Location-based estimates
      </h3>

      <div className="space-y-2">
        <div className="space-y-1">
          <Label className="text-xs text-gray-600">Anthropic API key</Label>
          <div className="relative">
            <Key className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
            <Input
              type={showKey ? "text" : "password"}
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-ant-..."
              className="pl-8 pr-14 text-sm bg-white border-gray-200"
            />
            <button
              type="button"
              onClick={() => setShowKey(!showKey)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-gray-500 hover:text-gray-700"
            >
              {showKey ? "hide" : "show"}
            </button>
          </div>
          <p className="text-xs text-gray-500">Not stored. Used only for this request.</p>
        </div>

        <div className="space-y-1">
          <Label className="text-xs text-gray-600">Location</Label>
          <div className="flex gap-2">
            <Input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLookup()}
              placeholder="e.g. Austin, TX"
              className="text-sm bg-white border-gray-200 flex-1"
            />
            <button
              onClick={handleLookup}
              disabled={loading || !apiKey.trim() || !location.trim()}
              className="px-3 py-1.5 text-sm font-medium text-white bg-brand-600 hover:bg-brand-700 disabled:bg-gray-300 rounded-md transition-colors flex items-center gap-1.5"
            >
              {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <MapPin className="h-3.5 w-3.5" />}
              Estimate
            </button>
          </div>
        </div>
      </div>

      {error && (
        <p className="text-xs text-red-600 bg-red-50 rounded px-2 py-1.5">{error}</p>
      )}

      {estimates && (
        <div className="bg-gray-50 rounded-md border border-gray-200 p-3 space-y-2">
          <p className="text-xs font-medium text-gray-800">Suggested values for {location}:</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1">
            {(Object.entries(estimates) as [keyof LocationEstimates, number][]).map(
              ([key, value]) =>
                FIELD_LABELS[key] && (
                  <div key={key} className="flex justify-between text-xs">
                    <span className="text-gray-600">{FIELD_LABELS[key]}</span>
                    <span className="font-medium text-gray-900">{formatValue(key, value)}</span>
                  </div>
                )
            )}
          </div>
          <div className="flex gap-2 pt-1">
            <button
              onClick={applyEstimates}
              className="flex-1 px-3 py-1.5 text-sm font-medium text-white bg-brand-600 hover:bg-brand-700 rounded-md transition-colors"
            >
              Apply all
            </button>
            <button
              onClick={() => setEstimates(null)}
              className="px-3 py-1.5 text-sm text-gray-600 hover:text-gray-800 transition-colors"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
