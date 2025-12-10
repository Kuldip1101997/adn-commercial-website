/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      colors: {
        'custom-green': '#397F77',
        // 'custom-yellowDark': "#E19D30",
        'custom-darkBlack': "#7A7A7A",
        'custom-black': "#0C261A",
        'custom-light':"#E5FFF4",
        'custom-darkGreen': "#2B8761"
      }
      // fill: linear-gradient(91deg, #BCEAE1 0%, #F4DFA8 100%);

    },
  },
  plugins: [
    require('@tailwindcss/line-clamp')
  ],
}
