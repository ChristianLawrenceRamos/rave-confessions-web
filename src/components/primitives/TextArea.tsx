'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  maxLength?: number;
  showCounter?: boolean;
}

const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ className, label, error, helperText, maxLength, showCounter = false, id, value, ...props }, ref) => {
    const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;
    const currentLength = typeof value === 'string' ? value.length : 0;
    const isOverLimit = maxLength && currentLength > maxLength;
    
    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={textareaId}
            className="block text-sm font-medium text-textPrimary mb-2"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <textarea
            id={textareaId}
            className={cn(
              'flex min-h-[80px] w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-textPrimary placeholder:text-textTertiary',
              'focus:outline-none focus:ring-2 focus:ring-plurPink focus:ring-offset-2 focus:ring-offset-ink',
              'disabled:cursor-not-allowed disabled:opacity-50',
              'resize-vertical',
              error && 'border-error focus:ring-error',
              isOverLimit && 'border-warning focus:ring-warning',
              className
            )}
            ref={ref}
            value={value}
            maxLength={maxLength}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={[
              error ? `${textareaId}-error` : undefined,
              helperText ? `${textareaId}-helper` : undefined,
              showCounter ? `${textareaId}-counter` : undefined,
            ].filter(Boolean).join(' ')}
            {...props}
          />
          {showCounter && maxLength && (
            <div
              id={`${textareaId}-counter`}
              className={cn(
                'absolute bottom-2 right-2 text-xs',
                isOverLimit ? 'text-warning' : 'text-textTertiary'
              )}
            >
              {currentLength}/{maxLength}
            </div>
          )}
        </div>
        {error && (
          <p id={`${textareaId}-error`} className="mt-1 text-sm text-error" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={`${textareaId}-helper`} className="mt-1 text-sm text-textTertiary">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);
TextArea.displayName = 'TextArea';

export { TextArea };
