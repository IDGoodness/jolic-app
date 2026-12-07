export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Oswald', 'Impact', 'Arial Narrow', 'sans-serif'],
      },
      colors: {
        stage: {
          DEFAULT: '#0D0A09',
          elevated: '#161110',
        },
        cream: '#EFEFD8',
        paper: {
          DEFAULT: '#F6F4EA',
          card: '#ECE8D5',
        },
        crimson: {
          DEFAULT: '#8B1A1A',
          deep: '#4C0D10',
        },
        limepop: '#C2E527',
      },
    },
  },
  plugins: []
};
