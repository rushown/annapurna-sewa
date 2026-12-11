import { cn } from "@/lib/cn";

interface ChoiceButtonProps {
  name: string;
  label: string;
  checked: boolean;
  onSelect: () => void;
}

/** A radio button that looks like a button, large enough for a thumb. */
export function ChoiceButton({ name, label, checked, onSelect }: ChoiceButtonProps) {
  return (
    <label
      className={cn(
        "flex min-h-11 cursor-pointer items-center justify-center rounded-lg border px-3 py-2 text-center text-sm font-semibold text-dark has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary",
        checked ? "border-primary-dark bg-primary/10 text-primary-dark" : "border-black/15 hover:bg-black/5",
      )}
    >
      <input type="radio" name={name} checked={checked} onChange={onSelect} className="sr-only" />
      {label}
    </label>
  );
}
