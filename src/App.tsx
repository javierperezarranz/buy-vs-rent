import { useReducer, useMemo } from "react";
import type { Inputs } from "./types";
import { DEFAULT_INPUTS } from "./defaults";
import { calculateAll } from "./calculations";
import { LocationLookup } from "./components/LocationLookup";
import { InputPanel } from "./components/InputPanel";
import { SummaryCard, MilestoneCards } from "./components/SummaryCards";
import { NetWorthChart } from "./components/NetWorthChart";
import { BreakdownChart } from "./components/BreakdownChart";
import { YearTable } from "./components/YearTable";
import { RotateCcw } from "lucide-react";

type Action = { type: "SET_FIELD"; field: keyof Inputs; value: number } | { type: "RESET" };

function reducer(state: Inputs, action: Action): Inputs {
  switch (action.type) {
    case "SET_FIELD":
      return { ...state, [action.field]: action.value };
    case "RESET":
      return DEFAULT_INPUTS;
  }
}

export default function App() {
  const [inputs, dispatch] = useReducer(reducer, DEFAULT_INPUTS);
  const { derived, yearResults } = useMemo(() => calculateAll(inputs), [inputs]);

  function handleUpdate(field: keyof Inputs, value: number) {
    dispatch({ type: "SET_FIELD", field, value });
  }

  return (
    <div className="min-h-screen bg-gray-200">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="font-reckless font-light tracking-tight text-2xl lg:text-3xl text-gray-900">
            Buy vs. Rent calculator
          </h1>
          <button
            onClick={() => dispatch({ type: "RESET" })}
            className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>
        </div>
      </header>

      <main>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          <div className="lg:grid lg:grid-cols-5 lg:gap-8">
            <div className="lg:col-span-2 space-y-4 mb-8 lg:mb-0">
              <div className="lg:sticky lg:top-[73px] space-y-4 lg:max-h-[calc(100vh-89px)] lg:overflow-y-auto lg:pr-1">
                <LocationLookup onUpdate={handleUpdate} />
                <InputPanel inputs={inputs} onUpdate={handleUpdate} />
              </div>
            </div>

            <div className="lg:col-span-3 space-y-6">
              <SummaryCard yearResults={yearResults} derived={derived} />
              <NetWorthChart yearResults={yearResults} />
              <MilestoneCards yearResults={yearResults} />
              <BreakdownChart yearResults={yearResults} />
            </div>
          </div>
        </div>

        <div className="px-4 sm:px-6 lg:px-8 pb-6 lg:pb-8">
          <YearTable yearResults={yearResults} />
        </div>
      </main>
    </div>
  );
}
