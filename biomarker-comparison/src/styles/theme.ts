/**
 * Theme configuration for the Biomarker Comparison Platform
 * Defines colors, spacing, and other design tokens
 */

/**
 * Health category color mapping
 * Each category has its own distinct color for visual identification
 */
export const categoryColors: Record<string, string> = {
  'heart-vascular-health': '#DC2626', // Red
  'liver-health': '#16A34A', // Green
  'kidney-health': '#2563EB', // Blue
  'metabolic-health': '#CA8A04', // Yellow/Amber
  'hormones': '#C026D3', // Purple
  'vitamins-minerals': '#EA580C', // Orange
  'immune-function': '#0891B2', // Cyan
  'thyroid-function': '#DB2777', // Pink
  'inflammation-markers': '#DC2626', // Red (similar to heart but will be differentiated)
  'blood-health': '#7C2D12', // Brown
  'bone-health': '#475569', // Slate
  'digestive-health': '#059669', // Emerald
  'cancer-screening': '#991B1B', // Dark Red
  'other-advanced': '#64748B', // Gray
};

/**
 * Get color for a specific category
 * @param categoryId - The category ID
 * @returns Color hex code for the category
 */
export function getCategoryColor(categoryId: string): string {
  return categoryColors[categoryId] || categoryColors['other-advanced'];
}

/**
 * Application theme settings
 */
export const theme = {
  colors: {
    primary: '#2563EB',
    secondary: '#64748B',
    success: '#16A34A',
    warning: '#CA8A04',
    error: '#DC2626',
    background: '#FFFFFF',
    surface: '#F8FAFC',
    text: {
      primary: '#0F172A',
      secondary: '#64748B',
      disabled: '#94A3B8',
    },
    border: '#E2E8F0',
    hover: '#F1F5F9',
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem',
  },
  borderRadius: {
    sm: '0.25rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
  },
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
  },
} as const;

