import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, ViewStyle, TextStyle } from 'react-native';
import { cn } from './utils';

interface ButtonProps {
  children: React.ReactNode;
  onPress?: () => void;
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export function Button({
  children,
  onPress,
  variant = 'default',
  size = 'default',
  disabled = false,
  loading = false,
  className,
  style,
  textStyle,
}: ButtonProps) {
  const baseClasses = 'touch-target rounded-xl flex-row items-center justify-center';
  
  const variantClasses = {
    default: 'bg-brand',
    destructive: 'bg-danger',
    outline: 'border border-stroke bg-transparent',
    secondary: 'bg-stroke',
    ghost: 'bg-transparent',
    link: 'bg-transparent',
  };
  
  const sizeClasses = {
    default: 'px-4 py-3',
    sm: 'px-3 py-2',
    lg: 'px-6 py-4',
    icon: 'p-3',
  };
  
  const textVariantClasses = {
    default: 'text-white',
    destructive: 'text-white',
    outline: 'text-text-primary',
    secondary: 'text-text-primary',
    ghost: 'text-text-primary',
    link: 'text-brand',
  };
  
  const textSizeClasses = {
    default: 'text-base font-medium',
    sm: 'text-sm font-medium',
    lg: 'text-lg font-medium',
    icon: 'text-base',
  };
  
  const isDisabled = disabled || loading;
  
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        isDisabled && 'opacity-50',
        className
      )}
      style={style}
    >
      {loading ? (
        <ActivityIndicator 
          size="small" 
          color={variant === 'default' || variant === 'destructive' ? 'white' : '#6D28D9'} 
        />
      ) : (
        <Text 
          className={cn(
            textVariantClasses[variant],
            textSizeClasses[size],
            'text-center'
          )}
          style={textStyle}
        >
          {children}
        </Text>
      )}
    </TouchableOpacity>
  );
}
