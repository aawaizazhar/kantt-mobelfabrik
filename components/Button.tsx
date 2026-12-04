import { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'icon';
}

export function Button({ variant = 'secondary', className = '', ...props }: ButtonProps) {
  let baseClasses = '';
  
  if (variant === 'icon') {
    baseClasses = 'r-add'; // Or we could standardise tailwind classes here
  } else if (variant === 'primary') {
    baseClasses = 'btn-sq solid'; // primary uses bg-cta, text-paper
  } else {
    baseClasses = 'btn-sq'; // secondary uses outline
  }

  return (
    <button 
      className={`${baseClasses} ${className}`.trim()} 
      {...props} 
    />
  );
}
