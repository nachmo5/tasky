import { useEffect, useLayoutEffect, useRef, useState } from "react";

const DEFAULT_DEBOUNCE_MS = 100;

interface UseDebouncedvalueOptions<TValue> {
  value: TValue;
  formatValue: (value: TValue) => string;
  parseValue: (text: string) => TValue | undefined;
  onChange: (value: TValue) => void;
  debounceMs?: number;
}

export function useDebouncedValue<TValue>({
  value,
  formatValue,
  parseValue,
  onChange,
  debounceMs = DEFAULT_DEBOUNCE_MS,
}: UseDebouncedvalueOptions<TValue>) {
  const [text, setText] = useState(() => formatValue(value));
  const [syncedValue, setSyncedValue] = useState(value);
  const [reportedValue, setReportedValue] = useState<{ value: TValue } | null>(null);
  const latestPropsRef = useRef({ value, formatValue, parseValue, onChange, debounceMs });
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  if (value !== syncedValue) {
    setSyncedValue(value);
    if (value !== reportedValue?.value) setText(formatValue(value));
  }

  useLayoutEffect(() => {
    latestPropsRef.current = { value, formatValue, parseValue, onChange, debounceMs };
  });

  useEffect(() => () => clearTimeout(debounceTimerRef.current), []);

  function commitText(nextText: string) {
    clearTimeout(debounceTimerRef.current);
    const latest = latestPropsRef.current;
    const nextValue = latest.parseValue(nextText);
    if (nextValue === undefined || nextValue === latest.value) return;
    setReportedValue({ value: nextValue });
    latest.onChange(nextValue);
  }

  function handleChange(nextText: string) {
    setText(nextText);
    clearTimeout(debounceTimerRef.current);
    const ms = latestPropsRef.current.debounceMs;
    debounceTimerRef.current = setTimeout(() => commitText(nextText), ms);
  }

  function handleBlur() {
    commitText(text);
    const latest = latestPropsRef.current;
    if (latest.parseValue(text) === undefined) {
      setText(latest.formatValue(latest.value));
    }
  }

  return {
    text,
    onChange: handleChange,
    onBlur: handleBlur,
    flush: () => commitText(text),
  };
}
