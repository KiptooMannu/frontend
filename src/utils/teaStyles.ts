// Tea Industry Color Palette CSS Classes
// Use these throughout the application for consistent tea-themed styling

export const TeaStyles = {
  // Button Styles
  primaryButton: 'rounded-lg bg-tea-600 hover:bg-tea-700 text-white font-semibold px-4 py-2 transition-colors duration-200 disabled:opacity-70',
  secondaryButton: 'rounded-lg bg-teabrown-100 hover:bg-teabrown-200 text-teabrown-900 font-semibold px-4 py-2 transition-colors duration-200',
  tertiaryButton: 'rounded-lg border-2 border-tea-600 hover:border-tea-700 text-tea-700 hover:text-tea-800 font-semibold px-4 py-2 transition-colors duration-200',
  dangerButton: 'rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 transition-colors duration-200 disabled:opacity-70',
  
  // Input Styles
  input: 'w-full rounded-lg border-2 border-teacream-200 px-4 py-2 text-teabrown-900 placeholder-teabrown-300 focus:border-tea-600 focus:outline-none focus:ring-2 focus:ring-tea-200 transition-all',
  textarea: 'w-full rounded-lg border-2 border-teacream-200 px-4 py-2 text-teabrown-900 placeholder-teabrown-300 focus:border-tea-600 focus:outline-none focus:ring-2 focus:ring-tea-200 transition-all',
  select: 'w-full rounded-lg border-2 border-teacream-200 px-4 py-2 text-teabrown-900 focus:border-tea-600 focus:outline-none focus:ring-2 focus:ring-tea-200 transition-all',
  
  // Card Styles
  card: 'rounded-lg bg-white p-5 shadow-md border-t-4 border-tea-500',
  cardBrown: 'rounded-lg bg-white p-5 shadow-md border-l-4 border-teabrown-600',
  cardGold: 'rounded-lg bg-white p-5 shadow-md border-l-4 border-teagold-500',
  
  // Badge Styles
  badgePrimary: 'inline-block rounded-full bg-tea-100 text-tea-900 px-3 py-1 text-xs font-semibold',
  badgeBrown: 'inline-block rounded-full bg-teabrown-100 text-teabrown-900 px-3 py-1 text-xs font-semibold',
  badgeGold: 'inline-block rounded-full bg-teagold-100 text-teagold-900 px-3 py-1 text-xs font-semibold',
  badgeSuccess: 'inline-block rounded-full bg-green-100 text-green-900 px-3 py-1 text-xs font-semibold',
  badgeWarning: 'inline-block rounded-full bg-amber-100 text-amber-900 px-3 py-1 text-xs font-semibold',
  badgeDanger: 'inline-block rounded-full bg-red-100 text-red-900 px-3 py-1 text-xs font-semibold',
  
  // Table Styles
  tableHeader: 'bg-tea-700 text-white font-semibold',
  tableRow: 'border-b border-teacream-200 hover:bg-teacream-50 transition-colors',
  tableCell: 'px-4 py-3 text-teabrown-900',
  
  // Label Styles
  label: 'block text-sm font-semibold text-teabrown-900 mb-2',
  labelOptional: 'block text-sm font-semibold text-teabrown-900 mb-2 after:content-["(optional)"] after:text-teabrown-500 after:ml-1 after:text-xs',
  
  // Alert Styles
  alertSuccess: 'rounded-lg bg-green-50 border-l-4 border-green-600 p-4 text-green-800',
  alertError: 'rounded-lg bg-red-50 border-l-4 border-red-600 p-4 text-red-800',
  alertWarning: 'rounded-lg bg-amber-50 border-l-4 border-amber-600 p-4 text-amber-800',
  alertInfo: 'rounded-lg bg-tea-50 border-l-4 border-tea-600 p-4 text-tea-800',
  
  // Text Styles
  heading1: 'text-3xl font-bold text-teabrown-900',
  heading2: 'text-2xl font-bold text-teabrown-900',
  heading3: 'text-xl font-bold text-teabrown-900',
  subtitle: 'text-sm text-teabrown-600',
  
  // Gradient Styles
  gradient: 'bg-gradient-to-br from-tea-700 to-teabrown-800',
  gradientLight: 'bg-gradient-to-br from-tea-50 to-teagold-50',
  
  // Status Indicators
  statusActive: 'inline-block w-2 h-2 rounded-full bg-green-600 mr-2',
  statusInactive: 'inline-block w-2 h-2 rounded-full bg-red-600 mr-2',
  statusPending: 'inline-block w-2 h-2 rounded-full bg-amber-600 mr-2',
};

// React Component Helper Props
export const teaInputProps = {
  className: TeaStyles.input,
  style: {
    borderRadius: '0.5rem',
  }
};

export const teaPrimaryButtonProps = {
  className: TeaStyles.primaryButton,
};

export const teaSecondaryButtonProps = {
  className: TeaStyles.secondaryButton,
};
