type CheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: React.ReactNode;
  id: string;
};

export function Checkbox({ checked, onChange, label, id }: CheckboxProps) {
  return (
    <label
      htmlFor={id}
      className="group flex cursor-pointer select-none items-start gap-3"
    >
      <span className="relative mt-0.5 shrink-0">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="peer sr-only"
          aria-describedby={`${id}-label`}
        />
        <span
          aria-hidden="true"
          className="flex size-5 items-center justify-center rounded-sm border border-line-strong bg-white text-white transition-colors duration-150 motion-reduce:transition-none peer-checked:border-brand peer-checked:bg-brand peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand"
        >
          <svg
            viewBox="0 0 24 24"
            className="hidden size-4 peer-checked:block group-has-checked:block"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
      </span>

      <span id={`${id}-label`} className="text-sm leading-snug text-ink-soft">
        {label}
      </span>
    </label>
  );
}
