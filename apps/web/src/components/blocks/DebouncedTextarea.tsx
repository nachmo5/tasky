import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { Textarea } from "../base/textarea";

interface DebouncedTextAreaProps {
  value: string;
  onChange: (value: string) => void;
  debounceMs?: number;
  placeholder?: string;
  rows?: number;
  disabled?: boolean;
  className?: string;
}

export function DebouncedTextArea({
  value,
  onChange,
  debounceMs = 300,
  placeholder,
  rows = 4,
  disabled = false,
  className,
}: DebouncedTextAreaProps) {
  const {
    text,
    onChange: handleChange,
    onBlur,
  } = useDebouncedValue({
    value,
    formatValue: (value) => value,
    parseValue: (text) => text,
    onChange,
    debounceMs,
  });

  return (
    <Textarea
      value={text}
      onChange={(event) => handleChange(event.target?.value)}
      onBlur={onBlur}
      placeholder={placeholder}
      rows={rows}
      disabled={disabled}
      className={className}
    />
  );
}
