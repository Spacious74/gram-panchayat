import "./Button.css";

const Button = ({ children, variant = "filled", onClick }) => {
    
  const className = variant === "outlined" ? "btn btn-outlined" : "btn btn-filled";

  return (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;
