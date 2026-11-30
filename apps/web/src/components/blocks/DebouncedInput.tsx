import type { ComponentProps } from "react";
import { Input } from "../base/input";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";

const INPUT_DEBOUNCE_MS = 100;

type DebouncedInputProps<TValue> = Omit<ComponentProps<typeof Input>, "value" | "defaultValue" | "onChange"> & {
  value: TValue;
  formatValue: (value: TValue) => string;
  parseValue: (text: string) => TValue | undefined;
  onChange: (value: TValue) => void;
};

export function DebouncedInput<TValue>({
  value,
  formatValue,
  parseValue,
  onChange,
  onBlur,
  ...inputProps
}: DebouncedInputProps<TValue>) {
  const debounced = useDebouncedValue({
    value,
    formatValue,
    parseValue,
    onChange,
    debounceMs: INPUT_DEBOUNCE_MS,
  });

  return (
    <Input
      {...inputProps}
      value={debounced.text}
      onChange={(e) => debounced.onChange(e.target.value)}
      onBlur={(e) => {
        debounced.onBlur();
        onBlur?.(e);
      }}
    />
  );
}
