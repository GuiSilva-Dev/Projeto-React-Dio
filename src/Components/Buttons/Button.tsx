import './Button.css'

interface ButtonProps {
    label: string
}


function Button({label}){
    return(
        <button>{label}</button>
    )
}

export default Button;