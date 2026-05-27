import React from 'react';
import { View, ViewStyle } from 'react-native';
import { cn } from './utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  style?: ViewStyle;
}

export function Card({ children, className, style }: CardProps) {
  return (
    <View 
      className={cn(
        'bg-surface border border-stroke rounded-2xl card-shadow',
        className
      )}
      style={style}
    >
      {children}
    </View>
  );
}

interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
  style?: ViewStyle;
}

export function CardHeader({ children, className, style }: CardHeaderProps) {
  return (
    <View 
      className={cn('p-6 pb-3', className)}
      style={style}
    >
      {children}
    </View>
  );
}

interface CardContentProps {
  children: React.ReactNode;
  className?: string;
  style?: ViewStyle;
}

export function CardContent({ children, className, style }: CardContentProps) {
  return (
    <View 
      className={cn('p-6 pt-0', className)}
      style={style}
    >
      {children}
    </View>
  );
}

interface CardFooterProps {
  children: React.ReactNode;
  className?: string;
  style?: ViewStyle;
}

export function CardFooter({ children, className, style }: CardFooterProps) {
  return (
    <View 
      className={cn('p-6 pt-3', className)}
      style={style}
    >
      {children}
    </View>
  );
}
