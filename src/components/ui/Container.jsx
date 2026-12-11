import React from 'react';

/**
 * Standardized Layout Container
 * Variants:
 * - luxury: max-w-[1750px] with responsive padding for primary sections
 * - editorial: max-w-4xl centered container for textual / artisan narratives
 */
export default function Container({
  variant = 'luxury',
  className = '',
  children,
  as: Component = 'div',
  ...props
}) {
  const containerClass =
    variant === 'editorial' ? 'container-editorial' : 'container-luxury';

  return (
    <Component className={`${containerClass} ${className}`.trim()} {...props}>
      {children}
    </Component>
  );
}
