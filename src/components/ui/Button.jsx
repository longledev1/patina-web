import React from 'react';

/**
 * High-Fashion Editorial Button Component
 * Standardized across PATINA Design System
 * 
 * Variants:
 * - monolith-black: Solid black monolithic block button with hover depth
 * - monolith-white: Solid white monolithic block button
 * - hairline-light: Border hairline invert for light backgrounds
 * - hairline-dark: Border hairline invert for dark backgrounds
 */
export default function Button({
  variant = 'monolith-black',
  className = '',
  children,
  as: Component = 'button',
  ...props
}) {
  const variantClasses = {
    'monolith-black': 'btn-monolith-black',
    'monolith-white': 'btn-monolith-white',
    'hairline-light': 'btn-hairline-light',
    'hairline-dark': 'btn-hairline-dark',
  };

  const selectedClass = variantClasses[variant] || variantClasses['monolith-black'];

  return (
    <Component
      className={`${selectedClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  );
}
