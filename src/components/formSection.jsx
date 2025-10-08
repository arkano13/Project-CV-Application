export function Formsection({
  label,
  type,
  placeholder,
  className,
  name,
  value,
  onChange,
  inputRef,
  onKeyDown,
}) {
  return (
    <>
      <div className={className}>
        <label>{label}</label>
        <input
          type={type}
          placeholder={placeholder}
          name={name}
          value={value}
          onChange={onChange}
          ref={inputRef}
          onKeyDown={onKeyDown} 

        />
      </div>
    </>
  );
}

export default Formsection;
