interface ButtonSize {
  small: string;
  medium: string;
  large: string;
}

interface ButtonVariant {
  primary: string;
  secondary: string;
  danger: string;
}

interface ButtonProps {
  children: React.ReactNode;
  size?: keyof ButtonSize;
  variant?: keyof ButtonVariant;
  onClick?: () => void;
  disabled?: boolean;
} 

export { ButtonProps, ButtonSize, ButtonVariant }
