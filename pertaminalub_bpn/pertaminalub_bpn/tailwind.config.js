module.exports = {
  content: [
    "./pages/*.{html,js}",
    "./index.html",
    "./components/*.{html,js}",
    "./src/**/*.{html,js}"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Pertamina Heritage Blue
        primary: {
          DEFAULT: "#003366", // pertamina-blue
          50: "#E6F0FF", // pertamina-blue-50
          100: "#CCE0FF", // pertamina-blue-100
          200: "#99C2FF", // pertamina-blue-200
          300: "#66A3FF", // pertamina-blue-300
          400: "#3385FF", // pertamina-blue-400
          500: "#0066CC", // pertamina-blue-500
          600: "#0052A3", // pertamina-blue-600
          700: "#003D7A", // pertamina-blue-700
          800: "#002952", // pertamina-blue-800
          900: "#001429", // pertamina-blue-900
        },
        
        // Secondary Colors - Interactive Blue
        secondary: {
          DEFAULT: "#0066CC", // interactive-blue
          50: "#E6F2FF", // interactive-blue-50
          100: "#CCE6FF", // interactive-blue-100
          200: "#99CCFF", // interactive-blue-200
          300: "#66B3FF", // interactive-blue-300
          400: "#3399FF", // interactive-blue-400
          500: "#0066CC", // interactive-blue-500
          600: "#0052A3", // interactive-blue-600
          700: "#003D7A", // interactive-blue-700
          800: "#002952", // interactive-blue-800
          900: "#001429", // interactive-blue-900
        },
        
        // Accent Colors - Energy Orange
        accent: {
          DEFAULT: "#FF6B35", // energy-orange
          50: "#FFF4F0", // energy-orange-50
          100: "#FFE8E0", // energy-orange-100
          200: "#FFD1C2", // energy-orange-200
          300: "#FFBAA3", // energy-orange-300
          400: "#FFA385", // energy-orange-400
          500: "#FF6B35", // energy-orange-500
          600: "#E55A2B", // energy-orange-600
          700: "#CC4A21", // energy-orange-700
          800: "#B23917", // energy-orange-800
          900: "#99290D", // energy-orange-900
        },
        
        // Background Colors
        background: "#FAFBFC", // warm-white
        surface: {
          DEFAULT: "#F5F7FA", // card-surface
          hover: "#EDF2F7", // card-surface-hover
        },
        
        // Text Colors
        text: {
          primary: "#1A202C", // text-primary
          secondary: "#4A5568", // text-secondary
          muted: "#718096", // text-muted
          disabled: "#A0AEC0", // text-disabled
        },
        
        // Status Colors
        success: {
          DEFAULT: "#38A169", // success-green
          50: "#F0FFF4", // success-green-50
          100: "#C6F6D5", // success-green-100
          200: "#9AE6B4", // success-green-200
          300: "#68D391", // success-green-300
          400: "#48BB78", // success-green-400
          500: "#38A169", // success-green-500
          600: "#2F855A", // success-green-600
          700: "#276749", // success-green-700
          800: "#22543D", // success-green-800
          900: "#1C4532", // success-green-900
        },
        
        warning: {
          DEFAULT: "#D69E2E", // warning-yellow
          50: "#FFFBEB", // warning-yellow-50
          100: "#FEF5E7", // warning-yellow-100
          200: "#FED7AA", // warning-yellow-200
          300: "#FDBA74", // warning-yellow-300
          400: "#FB923C", // warning-yellow-400
          500: "#D69E2E", // warning-yellow-500
          600: "#C05621", // warning-yellow-600
          700: "#9C4221", // warning-yellow-700
          800: "#7C2D12", // warning-yellow-800
          900: "#451A03", // warning-yellow-900
        },
        
        error: {
          DEFAULT: "#E53E3E", // error-red
          50: "#FEF2F2", // error-red-50
          100: "#FEE2E2", // error-red-100
          200: "#FECACA", // error-red-200
          300: "#FCA5A5", // error-red-300
          400: "#F87171", // error-red-400
          500: "#E53E3E", // error-red-500
          600: "#DC2626", // error-red-600
          700: "#B91C1C", // error-red-700
          800: "#991B1B", // error-red-800
          900: "#7F1D1D", // error-red-900
        },
        
        // Border Colors
        border: {
          DEFAULT: "#E2E8F0", // border-gray
          light: "#F7FAFC", // border-light
          dark: "#CBD5E0", // border-dark
        },
      },
      
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        jetbrains: ['JetBrains Mono', 'monospace'],
      },
      
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
      
      boxShadow: {
        'custom-sm': '0 1px 3px rgba(0, 0, 0, 0.1)',
        'custom-md': '0 4px 6px rgba(0, 0, 0, 0.1)',
        'custom-lg': '0 10px 25px rgba(0, 0, 0, 0.15)',
        'card': '0 1px 3px rgba(0, 0, 0, 0.1)',
        'card-hover': '0 4px 6px rgba(0, 0, 0, 0.1)',
        'modal': '0 10px 25px rgba(0, 0, 0, 0.15)',
      },
      
      borderRadius: {
        'none': '0',
        'sm': '0.125rem',
        DEFAULT: '0.25rem',
        'md': '0.375rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
        'full': '9999px',
      },
      
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      
      transitionDuration: {
        '200': '200ms',
        '300': '300ms',
        '400': '400ms',
      },
      
      transitionTimingFunction: {
        'ease-in-out': 'ease-in-out',
      },
      
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-in-out',
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [
    function({ addUtilities }) {
      const newUtilities = {
        '.text-gradient': {
          'background': 'linear-gradient(135deg, #003366, #0066CC)',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'background-clip': 'text',
        },
        '.border-status': {
          'border-left-width': '4px',
        },
      }
      addUtilities(newUtilities)
    }
  ],
}