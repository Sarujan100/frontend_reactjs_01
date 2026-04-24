const plugin = require('tailwindcss/plugin');
const colors = require("tailwindcss/colors");
const {
  default: flattenColorPalette,
} = require("tailwindcss/lib/util/flattenColorPalette");

module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      boxShadow: {
        DEFAULT: '0 1px 3px 0 rgba(0, 0, 0, 0.08), 0 1px 2px 0 rgba(0, 0, 0, 0.02)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -1px rgba(0, 0, 0, 0.02)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.01)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 10px 10px -5px rgba(0, 0, 0, 0.01)',
        input: `0px 2px 3px -1px rgba(0,0,0,0.1), 0px 1px 0px 0px rgba(25,28,33,0.02), 0px 0px 0px 1px rgba(25,28,33,0.08)`,
        'inner': 'inset 0 4px 8px 0 rgba(0, 0, 0, 0.3)',
      },
      outline: {
        blue: '2px solid rgba(0, 112, 244, 0.5)',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        manrope: ['Manrope', 'sans-serif'],
      },
      fontSize: {
        xxs: ['10px', { lineHeight: '14px' }],
        xs: ['12px', { lineHeight: '18px' }],
        sm: ['14px', { lineHeight: '22px' }],
        base: ['16px', { lineHeight: '16px' }],
        lg: ['18px', { lineHeight: '27px' }],
        xl: ['20px', { lineHeight: '30px' }],
        '2xl': ['24px', { lineHeight: '32px' }],
        '3xl': ['30px', { lineHeight: '40px' }],
        '4xl': ['36px', { lineHeight: '45px' }],
        '5xl': ['48px', { lineHeight: '60px' }],
        '6xl': ['60px', { lineHeight: '72px' }],
      },
      colors: {
        "Pri-Purple-400": "#582066",
        "white": "#FFFFFF",
        "Neutral-1000": "#E6E7E9",
        "Neutral-50": "#121417",
        "Neutral-100": "#24282F",
        "Neutral-200": "#363C46",
        "Neutral-400": "#5A6475",
        "Neutral-1000": "#E6E7E9",
        "Neutral-1200": "#EEEFEF",
        "Neutral-1300": "#F1F1F2",
        'custom-bg-gray': '#2A3F58',
        'primary-1': '#0C213C',
        'bg-light': '#F4F4F4',
        'page-bg': '#F5F6FA',
        'optional-1': '#5C7E8E',
        'yellow-1': '#FBBC05',
        'grey-1': '#959595',
        'green-1': '#00B69B',
        'reviewbar-bg': '#F7EAE2',
        'secondary-1': '#2A3F58',
        'customGray': '#F8F6F5',
        'optional-2': '#85AAB9',
      },
      screens: {
        xs: '440px',
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
      },
      borderWidth: {
        3: '3px',
      },
      minWidth: {
        36: '144px',
        44: '176px',
        56: '224px',
        60: '240px',
        72: '288px',
        80: '320px',
      },
      maxWidth: {
        '8xl': '1408px',
        '9xl': '1536px',
        '10xl': '1664px',
        '11xl': '1792px',
        '12xl': '1920px',
        '13xl': '2048px',
      },
      zIndex: {
        60: '60',
      },
    },
    maxHeight: {
      '100': '432px',
      '120': '512px',
      '140': '768px',
      '160': '960px',
      '180': '1152px',
      '200': '1344px',
    }
  },
  plugins: [
    addVariablesForColors,
    require('@tailwindcss/forms'),
    plugin(({ addVariant, e }) => {
      addVariant('sidebar-expanded', ({ modifySelectors, separator }) => {
        modifySelectors(({ className }) => `.sidebar-expanded .${e(`sidebar-expanded${separator}${className}`)}`);
      });
    }),
    plugin(function ({ addUtilities }) {
      addUtilities({
        '.hide-scrollbar': {
          'scrollbar-width': 'none',
          '-ms-overflow-style': 'none',
        },
        '.hide-scrollbar::-webkit-scrollbar': {
          display: 'none',
        },
      }, ['responsive']);
    }),
  ],
};

function addVariablesForColors({ addBase, theme }) {
  const allColors = flattenColorPalette(theme("colors"));
  const newVars = Object.fromEntries(
    Object.entries(allColors).map(([key, val]) => [`--${key}`, val])
  );

  addBase({
    ":root": newVars,
  });
}
