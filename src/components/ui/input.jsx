'use client';

const Input = ({id, type, value, placeholder, required, disabled, onChange}) => {
    return (
        <input
            className="w-full border border-gray-300 rounded-lg px-2 py-1 mb-4 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            id={id}
            type={type}
            value={value}
            placeholder={placeholder}
            required={required}
            disabled={disabled}
            onChange={onChange}
        />
    )
}

export default Input;