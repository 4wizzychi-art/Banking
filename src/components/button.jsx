import React from "react";

const Button = ({ 
  children, 
  onClick, 
  bg, 
  color, 
width,
  radius, 
  padding, 
  className 
}) => {


  return (
    <button 
      onClick={onClick} 
 
      className={className}
style = {
{
  width:width,
    color:color,
    padding:padding,
    background:bg,
    borderRadius:radius,
       display: "flex",
        justifyContent: "center",
        alignItems: "center",
}
  }
    >
      {children}
    </button>
  );
};

export default Button;
