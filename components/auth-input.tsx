type AuthInputProps = {
  id: string;
  label: string;
  type: "email" | "password";
  placeholder: string;
  autoComplete: string;
  // 입력값을 부모가 관리할 때만 넘긴다 (클라이언트 컴포넌트에서)
  value?: string;
  onChange?: (value: string) => void;
};

export default function AuthInput({
  id,
  label,
  type,
  placeholder,
  autoComplete,
  value,
  onChange,
}: AuthInputProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[14px] font-bold leading-[1.4]">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required
        placeholder={placeholder}
        autoComplete={autoComplete}
        value={value}
        onChange={onChange && ((event) => onChange(event.target.value))}
        className="w-full rounded-[12px] bg-[var(--input-bg)] px-4 py-[14px] text-[17px] leading-[1.4] outline-none transition-[background-color,box-shadow] duration-200 ease-in-out placeholder:text-[var(--placeholder)] focus:bg-[var(--card)] focus:shadow-[0_0_0_2px_var(--accent)]"
      />
    </div>
  );
}
