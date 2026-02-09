/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Night Jade Matrix Theme
        matrix: {
          primary: '#00C896',
          emerald: '#34D399',
          bg: '#050807',
          surface: '#0D1512',
          hover: '#15221C',
          text: '#E5F4ED',
          mute: '#9BB5AA',
          faint: '#6E8078',
          border: '#11201B',
          amber: '#FBBF24',
          lava: '#FB3C3C',
        },
        // Extended palette for flexibility
        jade: {
          50: '#E5FBF5',
          100: '#CCF7EB',
          200: '#99EFD7',
          300: '#66E7C3',
          400: '#33DFAF',
          500: '#00C896',
          600: '#00A078',
          700: '#00785A',
          800: '#00503C',
          900: '#00281E',
        },
        emerald: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          200: '#A7F3D0',
          300: '#6EE7B7',
          400: '#34D399',
          500: '#10B981',
          600: '#059669',
          700: '#047857',
          800: '#065F46',
          900: '#064E3B',
        },
      },
      boxShadow: {
        'glow-jade': '0 0 18px rgba(0, 200, 150, 0.25)',
        'glow-jade-strong': '0 0 24px rgba(0, 200, 150, 0.4)',
        'glow-emerald': '0 0 18px rgba(52, 211, 153, 0.25)',
        'glow-lava': '0 0 14px rgba(251, 60, 60, 0.35)',
        'glow-amber': '0 0 12px rgba(251, 191, 36, 0.3)',
      },
    },
  },
  plugins: [],
}