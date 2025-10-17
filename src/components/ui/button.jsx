'use client';

const Button = ({ type, text }) => {
    return (
        <button className="bg-black rounded-lg px-10 py-2 cursor-pointer text-white hover:bg-black/85" type={type}>
            {text}
        </button>
    )
}

export default Button;