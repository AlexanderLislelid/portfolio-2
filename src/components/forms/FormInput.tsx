import { useId } from "react";

export default function FormInput({
  label,
  name,
  type,
  placeholder,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
}) {
  const id = useId();
  const className =
    "font-sans p-2 bg-bg border-border border outline-none focus:border-primary focus:ring-0";

  return (
    <div className="font-mono flex flex-col gap-2 text-sm focus-within:text-primary">
      <label htmlFor={id}>{label}</label>
      {type === "textarea" ? (
        <textarea
          id={id}
          name={name}
          placeholder={placeholder}
          rows={6}
          className={`${className} resize-y`}
          required
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          className={className}
          required
        />
      )}
    </div>
  );
}
