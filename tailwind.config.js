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
          DEFAULT: '#F58220', // Primary is now Orange for buttons/active states
          50: '#FEF3E9',
          100: '#FDE1C8',
          200: '#FBC492',
          300: '#F9A65B',
          400: '#F78925',
          500: '#F58220',
          600: '#C4681A',
          700: '#934E13',
          800: '#62340D',
          900: '#311A06',
        },
        brandBlue: {
          DEFAULT: '#2F5D90',
          50: '#E9F0F7',
          100: '#D2E1EF',
          200: '#A5C3DF',
          300: '#78A4CF',
          400: '#4B86BF',
          500: '#2F5D90',
          600: '#254A73',
          700: '#1C3756',
          800: '#122539',
          900: '#09121D',
        },
        secondary: '#2F5D90', // Secondary is now Blue
        accent: '#F58220',
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444',
        background: '#F8FAFC',
        sidebar: '#0F172A',
        'sidebar-hover': '#1E293B',
        'sidebar-active': '#F58220',
        card: '#FFFFFF',
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'ui-sans-serif', 'system-ui'],
        heading: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(245,130,32,0.08), 0 4px 16px 0 rgba(245,130,32,0.06)',
        'card-hover': '0 8px 32px 0 rgba(245,130,32,0.14), 0 2px 8px 0 rgba(245,130,32,0.08)',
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
        'gradient-teal': 'linear-gradient(135deg, #F58220 0%, #FA9C4D 100%)',
        'gradient-blue': 'linear-gradient(135deg, #2F5D90 0%, #A5C3DF 100%)',
        'gradient-card': 'linear-gradient(135deg, rgba(245,130,32,0.08) 0%, rgba(250,156,77,0.04) 100%)',
        'gradient-sidebar': 'linear-gradient(180deg, #0F172A 0%, #1E293B 100%)',
      },
    },
  },
  plugins: [],
}
