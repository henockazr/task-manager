'use client'

const Label = ({id, placeholder}) => {
    return (
        <label className="font-semibold" htmlFor={id}>{placeholder}</label>
    )
}

export default Label;