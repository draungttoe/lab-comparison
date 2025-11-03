/**
 * TooltipProvider component
 * Context/provider for managing tooltip state (currently not needed but kept for future extensibility)
 */

import type { ReactNode } from 'react';

interface TooltipProviderProps {
  children: ReactNode;
}

/**
 * TooltipProvider - Currently a passthrough, but can be extended for global tooltip management
 */
export function TooltipProvider({ children }: TooltipProviderProps) {
  return <>{children}</>;
}

