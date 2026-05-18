'use client';

import { forwardRef, InputHTMLAttributes, TextareaHTMLAttributes, useState } from 'react';

export type InputType = 'text' | 'email' | 'phone' | 'password';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
  type?: InputType;
  error?: string;
  helperText?: string;
}

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  helperText?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      type = 'text',
      error,
      helperText,
      className = '',
      id,
      value,
      onChange,
      onFocus,
      onBlur,
      required = false,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(!!value);

    const inputId = id || `input-${label.toLowerCase().replace(/\s+/g, '-')}`;
    const isFloating = isFocused || hasValue;

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);
      setHasValue(!!e.target.value);
      onBlur?.(e);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setHasValue(!!e.target.value);
      onChange?.(e);
    };

    return (
      <div className={`relative ${className}`}>
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            type={type}
            value={value}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            required={required}
            aria-invalid={!!error}
            aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
            className={`
              peer w-full px-0 pt-6 pb-2
              font-sans text-[var(--text-base)]
              bg-transparent
              border-0 border-b-2
              ${error ? 'border-[var(--color-error)]' : 'border-[var(--color-text-secondary)]'}
              ${isFocused ? 'border-[var(--color-brand-primary)]' : ''}
              focus:outline-none focus:ring-0
              transition-colors duration-[var(--dur-base)]
              disabled:opacity-50 disabled:cursor-not-allowed
            `}
            {...props}
          />
          <label
            htmlFor={inputId}
            className={`
              absolute left-0 top-0
              font-sans pointer-events-none
              transition-all duration-[var(--dur-base)] ease-[var(--ease-out-expo)]
              ${isFloating ? 'text-[var(--text-xs)] translate-y-0' : 'text-[var(--text-base)] translate-y-6'}
              ${isFocused ? 'text-[var(--color-brand-primary)]' : 'text-[var(--color-text-secondary)]'}
              ${error ? 'text-[var(--color-error)]' : ''}
            `}
          >
            {label}
            {required && <span className="ml-1">*</span>}
          </label>
        </div>

        {error && (
          <p
            id={`${inputId}-error`}
            role="alert"
            aria-live="polite"
            className="mt-2 text-[var(--text-sm)] text-[var(--color-error)]"
          >
            {error}
          </p>
        )}

        {helperText && !error && (
          <p
            id={`${inputId}-helper`}
            className="mt-2 text-[var(--text-sm)] text-[var(--color-text-secondary)]"
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      error,
      helperText,
      className = '',
      id,
      value,
      onChange,
      onFocus,
      onBlur,
      required = false,
      rows = 4,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(!!value);

    const textareaId = id || `textarea-${label.toLowerCase().replace(/\s+/g, '-')}`;
    const isFloating = isFocused || hasValue;

    const handleFocus = (e: React.FocusEvent<HTMLTextAreaElement>) => {
      setIsFocused(true);
      onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
      setIsFocused(false);
      setHasValue(!!e.target.value);
      onBlur?.(e);
    };

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setHasValue(!!e.target.value);
      onChange?.(e);
    };

    return (
      <div className={`relative ${className}`}>
        <div className="relative">
          <textarea
            ref={ref}
            id={textareaId}
            value={value}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            required={required}
            rows={rows}
            aria-invalid={!!error}
            aria-describedby={error ? `${textareaId}-error` : helperText ? `${textareaId}-helper` : undefined}
            className={`
              peer w-full px-0 pt-6 pb-2
              font-sans text-[var(--text-base)]
              bg-transparent
              border-0 border-b-2
              ${error ? 'border-[var(--color-error)]' : 'border-[var(--color-text-secondary)]'}
              ${isFocused ? 'border-[var(--color-brand-primary)]' : ''}
              focus:outline-none focus:ring-0
              resize-none
              transition-colors duration-[var(--dur-base)]
              disabled:opacity-50 disabled:cursor-not-allowed
            `}
            {...props}
          />
          <label
            htmlFor={textareaId}
            className={`
              absolute left-0 top-0
              font-sans pointer-events-none
              transition-all duration-[var(--dur-base)] ease-[var(--ease-out-expo)]
              ${isFloating ? 'text-[var(--text-xs)] translate-y-0' : 'text-[var(--text-base)] translate-y-6'}
              ${isFocused ? 'text-[var(--color-brand-primary)]' : 'text-[var(--color-text-secondary)]'}
              ${error ? 'text-[var(--color-error)]' : ''}
            `}
          >
            {label}
            {required && <span className="ml-1">*</span>}
          </label>
        </div>

        {error && (
          <p
            id={`${textareaId}-error`}
            role="alert"
            aria-live="polite"
            className="mt-2 text-[var(--text-sm)] text-[var(--color-error)]"
          >
            {error}
          </p>
        )}

        {helperText && !error && (
          <p
            id={`${textareaId}-helper`}
            className="mt-2 text-[var(--text-sm)] text-[var(--color-text-secondary)]"
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

export { Input, Textarea };
export default Input;
