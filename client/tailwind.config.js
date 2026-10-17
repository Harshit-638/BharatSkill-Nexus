/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Unified Midnight Blue Design System
        page: '#E9EDF6',
        surface: {
          DEFAULT: '#FFFFFF',
          elevated: '#F8FAFC',
        },
        navy: {
          DEFAULT: '#17213D',
          dark: '#0F172A',
          card: '#1F2B4D',
          border: '#29385C',
          muted: '#D6DEEF',
        },
        primary: {
          DEFAULT: '#17213D',
          muted: '#53617B',
        },
        secondary: {
          DEFAULT: '#53617B',
        },
        border: {
          DEFAULT: '#D6DDEC',
          light: '#D6DDEC',
          dark: '#29385C',
        },
        accent: {
          blue: '#657BFA',
          'blue-hover': '#5268EB',
          'blue-light': '#DDE2FF',
          violet: '#A18AF5',
          'violet-hover': '#8E73EE',
          'violet-light': '#F3F0FE',
          coral: '#FF986B',
          'coral-hover': '#F28555',
          'coral-light': '#FFF3ED',
        },
        highlight: {
          blue: '#DDE2FF',
        },
        // Backward-compatibility aliases safely mapped to unified palette
        ivory: {
          DEFAULT: '#E9EDF6',
          50: '#F4F7FC',
          100: '#E9EDF6',
          200: '#DDE4F0',
          300: '#D6DDEC',
        },
        midnight: {
          DEFAULT: '#17213D',
          50: '#2A375C',
          100: '#222F50',
          200: '#1D2845',
          card: '#1F2B4D',
          surface: '#1F2B4D',
          border: '#29385C',
        },
        ink: {
          DEFAULT: '#17213D',
          surface: '#17213D',
          elevated: '#1F2B4D',
        },
        content: {
          light: '#17213D',
          'light-muted': '#53617B',
          dark: '#17213D', // Never white on general surfaces
          'dark-muted': '#53617B',
        },
        // Semantic status tokens
        success: {
          50: '#F0FDF4',
          100: '#DCFCE7',
          200: '#BBF7D0',
          600: '#16A34A',
          700: '#15803D',
          800: '#166534',
        },
        warning: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          600: '#D97706',
          700: '#B45309',
          800: '#92400E',
        },
        danger: {
          50: '#FEF2F2',
          100: '#FEE2E2',
          200: '#FECACA',
          600: '#DC2626',
          700: '#B91C1C',
          800: '#991B1B',
        },
        brand: {
          50: '#DDE2FF',
          100: '#DDE2FF',
          200: '#C7D2FE',
          300: '#A5B4FC',
          400: '#818CF8',
          500: '#657BFA',
          600: '#5268EB',
          700: '#4355CC',
          800: '#3441A3',
          900: '#17213D',
          950: '#17213D',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'Monaco', 'monospace'],
      },
      borderRadius: {
        'card': '14px',
        'subtle': '8px',
      },
      boxShadow: {
        'surface': '0 1px 3px 0 rgba(23, 33, 61, 0.05), 0 1px 2px -1px rgba(23, 33, 61, 0.04)',
        'elevated': '0 4px 6px -1px rgba(23, 33, 61, 0.07), 0 2px 4px -2px rgba(23, 33, 61, 0.05)',
        'navy-elevated': '0 10px 25px -5px rgba(23, 33, 61, 0.25)',
        'glow-blue': '0 0 20px -3px rgba(101, 123, 250, 0.35)',
        'glow-violet': '0 0 20px -3px rgba(161, 138, 245, 0.35)',
        'glow-coral': '0 0 20px -3px rgba(255, 152, 107, 0.35)',
      },
    },
  },
  plugins: [],
}
