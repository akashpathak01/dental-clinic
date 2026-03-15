/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0EA5A4',
          50: '#E0F7F7',
          100: '#B3ECEC',
          200: '#7DDEDE',
          300: '#47CFCF',
          400: '#1EC3C3',
          500: '#0EA5A4',
          600: '#0B8786',
          700: '#086968',
          800: '#054B4A',
          900: '#022C2C',
        },
        secondary: '#3B82F6',
        accent: '#22D3EE',
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444',
        background: '#F1F7F9',
        sidebar: '#0F172A',
        'sidebar-hover': '#1E293B',
        'sidebar-active': '#0EA5A4',
        card: '#FFFFFF',
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'ui-sans-serif', 'system-ui'],
        heading: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(14,165,164,0.08), 0 4px 16px 0 rgba(14,165,164,0.06)',
        'card-hover': '0 8px 32px 0 rgba(14,165,164,0.14), 0 2px 8px 0 rgba(14,165,164,0.08)',
        sm: '0 1px 3px rgba(0,0,0,0.06)',
        md: '0 4px 16px rgba(0,0,0,0.08)',
        lg: '0 8px 32px rgba(0,0,0,0.10)',
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'slide-down': 'slideDown 0.2s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-16px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
      backgroundImage: {
        'gradient-teal': 'linear-gradient(135deg, #0EA5A4 0%, #22D3EE 100%)',
        'gradient-blue': 'linear-gradient(135deg, #3B82F6 0%, #22D3EE 100%)',
        'gradient-card': 'linear-gradient(135deg, rgba(14,165,164,0.08) 0%, rgba(34,211,238,0.04) 100%)',
        'gradient-sidebar': 'linear-gradient(180deg, #0F172A 0%, #1E293B 100%)',
      },
    },
  },
  plugins: [],
}
