/**
 * Error Handling Utilities
 * Provides utilities for graceful error handling and user-friendly error messages
 */

/**
 * Network error types
 */
export type NetworkError = {
  type: 'network';
  message: string;
  status?: number;
};

/**
 * Data loading error types
 */
export type DataLoadingError = {
  type: 'data-loading';
  message: string;
  source?: string;
};

/**
 * Validation error types
 */
export type ValidationError = {
  type: 'validation';
  message: string;
  field?: string;
};

/**
 * Generic application error
 */
export type AppError = NetworkError | DataLoadingError | ValidationError;

/**
 * Creates a user-friendly error message from various error types
 */
export function formatErrorMessage(error: Error | AppError | unknown): string {
  // Handle AppError types
  if (typeof error === 'object' && error !== null && 'type' in error) {
    const appError = error as AppError;
    switch (appError.type) {
      case 'network':
        return `Connection error: ${appError.message}. Please check your internet connection and try again.`;
      case 'data-loading':
        return `Unable to load data: ${appError.message}. Please refresh the page.`;
      case 'validation':
        return appError.message;
      default:
        return 'An unexpected error occurred. Please try again.';
    }
  }

  // Handle standard Error objects
  if (error instanceof Error) {
    // Provide user-friendly messages for common errors
    if (error.message.includes('fetch') || error.message.includes('network')) {
      return 'Network error: Unable to load data. Please check your internet connection.';
    }
    if (error.message.includes('JSON') || error.message.includes('parse')) {
      return 'Data error: Unable to parse data. Please refresh the page.';
    }
    return `Error: ${error.message}`;
  }

  // Fallback for unknown errors
  return 'An unexpected error occurred. Please try again.';
}

/**
 * Wraps a function with error handling
 */
export function withErrorHandling<T extends (...args: unknown[]) => unknown>(
  fn: T,
  errorMessage?: string
): T {
  return ((...args: Parameters<T>) => {
    try {
      return fn(...args);
    } catch (error) {
      const message = errorMessage || formatErrorMessage(error);
      console.error('Error in function:', message, error);
      throw new Error(message);
    }
  }) as T;
}

/**
 * Safe async function wrapper
 */
export async function safeAsync<T>(
  fn: () => Promise<T>,
  fallback: T,
  errorMessage?: string
): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    const message = errorMessage || formatErrorMessage(error);
    console.error('Error in async function:', message, error);
    return fallback;
  }
}

/**
 * Validates a URL and returns a safe version or null
 */
export function validateUrl(url: string | undefined | null): string | null {
  if (!url || typeof url !== 'string' || url.trim() === '') {
    return null;
  }

  try {
    // Check if URL starts with http:// or https://
    if (!/^https?:\/\//i.test(url)) {
      return `https://${url}`;
    }

    // Validate URL format
    new URL(url);
    return url;
  } catch {
    return null;
  }
}

/**
 * Creates a safe click handler for external links
 */
export function createSafeLinkHandler(url: string | undefined | null): (() => void) | null {
  const safeUrl = validateUrl(url);
  if (!safeUrl) {
    return null;
  }

  return () => {
    try {
      window.open(safeUrl, '_blank', 'noopener,noreferrer');
    } catch (error) {
      console.error('Error opening link:', error);
      // Silently fail - user will see the link is not clickable
    }
  };
}

