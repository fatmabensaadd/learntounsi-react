import React from "react";
import { Link } from "react-router-dom";
import '../index.css';
const Card = ({ to, children, className = "", ...props }) => {
  
  const Wrapper = to ? Link : "div";
  const wrapperProps = to ? { to, style: { textDecoration: "none" } } : {};

  return (
    <Wrapper className={`card ${className}`} {...wrapperProps} {...props}>
      {children}
    </Wrapper>
  );
};

export default Card;