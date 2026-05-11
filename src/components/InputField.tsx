import { useState } from "react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Info } from "lucide-react";

interface InputFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  type?: "currency" | "percent" | "number" | "months" | "years";
  info?: string;
  step?: number;
  min?: number;
  max?: number;
}

function InfoIcon({ text }: { text: string }) {
  const [open, setOpen] = useState(false);

  return (
    <span className="relative inline-flex">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        onBlur={() => setOpen(false)}
        className="text-gray-400 hover:text-gray-600 transition-colors"
      >
        <Info className="h-3.5 w-3.5" />
      </button>
      {open && (
        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 z-50 w-52 rounded-md bg-gray-900 px-3 py-2 text-xs text-gray-100 shadow-lg">
          {text}
          <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900" />
        </span>
      )}
    </span>
  );
}

export function InputField({
  label,
  value,
  onChange,
  type = "number",
  info,
  step,
  min,
  max,
}: InputFieldProps) {
  const displayValue = type === "percent" ? (value * 100).toFixed(2) : value;

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = parseFloat(e.target.value);
    if (isNaN(raw)) return;
    onChange(type === "percent" ? raw / 100 : raw);
  }

  const prefix = type === "currency" ? "$" : undefined;
  const suffix = type === "percent" ? "%" : type === "months" ? "mo" : type === "years" ? "yr" : undefined;

  return (
    <div className="space-y-1">
      <div className="flex items-center gap-1">
        <Label className="text-sm text-gray-600">{label}</Label>
        {info && <InfoIcon text={info} />}
      </div>
      <div className="relative">
        {prefix && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">
            {prefix}
          </span>
        )}
        <Input
          type="number"
          value={displayValue}
          onChange={handleChange}
          step={step ?? (type === "percent" ? 0.01 : type === "currency" ? 1000 : 1)}
          min={min}
          max={max}
          className={prefix ? "pl-7" : suffix ? "pr-10" : ""}
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

export { InfoIcon };
