import type { Inputs } from "../types";
import { Slider } from "./ui/slider";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { formatCurrency, formatPercent } from "../formatters";
import { InfoIcon } from "./InputField";

interface KeyVariablesProps {
  inputs: Inputs;
  onUpdate: (field: keyof Inputs, value: number) => void;
}

interface KeySliderProps {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
  inputType: "currency" | "percent";
  info?: string;
}

function KeySlider({ label, value, onChange, min, max, step, format, inputType, info }: KeySliderProps) {
  const displayValue = inputType === "percent" ? (value * 100).toFixed(1) : value;

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = parseFloat(e.target.value);
    if (isNaN(raw)) return;
    const clamped = Math.min(max, Math.max(min, inputType === "percent" ? raw / 100 : raw));
    onChange(clamped);
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1">
          <Label className="text-sm font-medium text-gray-700">{label}</Label>
          {info && <InfoIcon text={info} />}
        </span>
        <span className="text-lg font-semibold text-gray-900">{format(value)}</span>
      </div>
      <Slider
        value={[value]}
        onValueChange={([v]) => onChange(v)}
        min={min}
        max={max}
        step={step}
        className="[&_[data-radix-slider-track]]:bg-gray-200 [&_[data-radix-slider-range]]:bg-brand-500 [&_[data-radix-slider-thumb]]:border-brand-500"
      />
      <div className="relative">
        {inputType === "currency" && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">$</span>
        )}
        <Input
          type="number"
          value={displayValue}
          onChange={handleInputChange}
          step={inputType === "percent" ? 0.1 : 10000}
          className={`bg-gray-50 border-gray-200 text-sm ${inputType === "currency" ? "pl-7" : "pr-8"}`}
        />
        {inputType === "percent" && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">%</span>
        )}
      </div>
    </div>
  );
}

export function KeyVariables({ inputs, onUpdate }: KeyVariablesProps) {
  return (
    <div>
      <h2 className="font-reckless font-light tracking-tight text-lg text-gray-900 mb-4">
        Key scenario variables
      </h2>
      <div className="space-y-6">
        <KeySlider
          label="Home purchase price"
          value={inputs.homePurchasePrice}
          onChange={(v) => onUpdate("homePurchasePrice", v)}
          min={100000}
          max={2000000}
          step={10000}
          format={formatCurrency}
          inputType="currency"
          info="Target home purchase price. All home-related costs (taxes, insurance, maintenance) scale with this."
        />
        <KeySlider
          label="Annual home appreciation"
          value={inputs.homeAppreciation}
          onChange={(v) => onUpdate("homeAppreciation", v)}
          min={0}
          max={0.15}
          step={0.005}
          format={(v) => formatPercent(v, 1)}
          inputType="percent"
          info="Expected annual increase in home value. National average is ~3-4%, but varies widely by market."
        />
        <KeySlider
          label="Upfront mortgage fee (% of loan)"
          value={inputs.upfrontMortgageFeePercent}
          onChange={(v) => onUpdate("upfrontMortgageFeePercent", v)}
          min={0}
          max={0.20}
          step={0.005}
          format={(v) => formatPercent(v, 1)}
          inputType="percent"
          info="One-time fee at closing (e.g. FHA upfront MIP, VA funding fee, or lender points). Reduces initial investment balance."
        />
        <KeySlider
          label="Annual savings rate"
          value={inputs.annualSavingsRate}
          onChange={(v) => onUpdate("annualSavingsRate", v)}
          min={0}
          max={0.50}
          step={0.01}
          format={(v) => formatPercent(v, 0)}
          inputType="percent"
          info="Percentage of combined income saved and invested each year. Applied to both rent and buy scenarios."
        />
      </div>
    </div>
  );
}
