import React from 'react';

const Button = ({ children, variant = 'gold', size = 'md', onClick, type = 'button', className = '', disabled = false, href = null }) => {
  const baseClasses = `btn btn--${variant} btn--${size} ${className} ${disabled ? 'disabled' : ''}`;

  if (href) {
    return (
      <a href={href} className={baseClasses.trim()} onClick={disabled ? undefined : onClick}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={baseClasses.trim()} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
};

export default Button;
