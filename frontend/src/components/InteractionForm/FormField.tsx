interface Props {
  label: string;
  value: string;
  placeholder?: string;
}

function FormField({
  label,
  value,
  placeholder = "",
}: Props) {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-2">
        {label}
      </label>

      <input
        value={value}
        placeholder={placeholder}
        readOnly
        className="
          w-full
          rounded-xl
          border
          border-slate-300
          bg-slate-50
          p-3
          text-slate-700
          focus:outline-none
        "
      />
    </div>
  );
}

export default FormField;