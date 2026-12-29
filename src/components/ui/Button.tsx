import { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

export type ButtonVariant =
  | 'quote'
  | 'primary'
  | 'deep'
  | 'outline'
  | 'outline-light'
  | 'cream';

export type ButtonSize = 'sm' | 'md' | 'lg';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  quote:
    'bg-terracotta text-offwhite hover:bg-terracotta-hover border border-transparent shadow-subtle',
  primary:
    'bg-muted-green text-offwhite hover:bg-muted-green-hover border border-transparent',
  deep:
    'bg-deep-botanical text-offwhite hover:bg-deep-botanical-hover border border-transparent',
  outline:
    'bg-transparent text-muted-green border border-muted-green/70 hover:bg-muted-green hover:text-offwhite',
  'outline-light':
    'bg-transparent text-offwhite border border-offwhite/70 hover:bg-offwhite hover:text-deep-botanical',
  cream:
    'bg-pale-cream text-warm-charcoal hover:bg-warm-sand border border-transparent shadow-subtle',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-10 px-5 text-[13px]',
  md: 'h-11 px-6 text-[14px]',
  lg: 'h-12 px-7 text-[14px]',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded-pill font-sans font-medium whitespace-nowrap transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed';

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

interface LinkButtonProps extends SharedProps {
  to: string;
  onClick?: () => void;
}

interface NativeButtonProps
  extends SharedProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> {
  to?: undefined;
}

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const { variant = 'primary', size = 'md', className = '', children } = props;
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if (props.to !== undefined) {
    return (
      <Link to={props.to} onClick={props.onClick} className={classes}>
        {children}
      </Link>
    );
  }

  const nativeProps: ButtonHTMLAttributes<HTMLButtonElement> = {
    type: props.type ?? 'button',
    disabled: props.disabled,
    onClick: props.onClick,
    'aria-label': props['aria-label'],
    'aria-expanded': props['aria-expanded'],
    'aria-controls': props['aria-controls'],
    id: props.id,
    name: props.name,
    value: props.value,
  };

  return (
    <button className={classes} {...nativeProps}>
      {children}
    </button>
  );
}
