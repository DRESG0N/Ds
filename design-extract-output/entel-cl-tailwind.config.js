/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(NaN, NaN%, 97%)',
            '100': 'hsl(NaN, NaN%, 94%)',
            '200': 'hsl(NaN, NaN%, 86%)',
            '300': 'hsl(NaN, NaN%, 76%)',
            '400': 'hsl(NaN, NaN%, 64%)',
            '500': 'hsl(NaN, NaN%, 50%)',
            '600': 'hsl(NaN, NaN%, 40%)',
            '700': 'hsl(NaN, NaN%, 32%)',
            '800': 'hsl(NaN, NaN%, 24%)',
            '900': 'hsl(NaN, NaN%, 16%)',
            '950': 'hsl(NaN, NaN%, 10%)',
            DEFAULT: '#002eff'
        },
        secondary: {
            '50': 'hsl(NaN, NaN%, 97%)',
            '100': 'hsl(NaN, NaN%, 94%)',
            '200': 'hsl(NaN, NaN%, 86%)',
            '300': 'hsl(NaN, NaN%, 76%)',
            '400': 'hsl(NaN, NaN%, 64%)',
            '500': 'hsl(NaN, NaN%, 50%)',
            '600': 'hsl(NaN, NaN%, 40%)',
            '700': 'hsl(NaN, NaN%, 32%)',
            '800': 'hsl(NaN, NaN%, 24%)',
            '900': 'hsl(NaN, NaN%, 16%)',
            '950': 'hsl(NaN, NaN%, 10%)',
            DEFAULT: '#f3f5ff'
        },
        accent: {
            '50': 'hsl(NaN, NaN%, 97%)',
            '100': 'hsl(NaN, NaN%, 94%)',
            '200': 'hsl(NaN, NaN%, 86%)',
            '300': 'hsl(NaN, NaN%, 76%)',
            '400': 'hsl(NaN, NaN%, 64%)',
            '500': 'hsl(NaN, NaN%, 50%)',
            '600': 'hsl(NaN, NaN%, 40%)',
            '700': 'hsl(NaN, NaN%, 32%)',
            '800': 'hsl(NaN, NaN%, 24%)',
            '900': 'hsl(NaN, NaN%, 16%)',
            '950': 'hsl(NaN, NaN%, 10%)',
            DEFAULT: '#42e8b4'
        },
        'neutral-50': '#000000',
        'neutral-100': '#0c0c0c',
        'neutral-200': '#ffffff',
        'neutral-300': '#a4a4a6',
        'neutral-400': '#66686c',
        'neutral-500': '#d7d7d7',
        'neutral-600': '#e9e9e9',
        'neutral-700': '#353444',
        'neutral-800': '#7c949c',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'Times',
            'sans-serif'
        ],
        heading: [
            'Inter',
            'sans-serif'
        ],
        font2: [
            'Barlow',
            'sans-serif'
        ],
        body: [
            'Arial',
            'sans-serif'
        ]
    },
    fontSize: {
        '9': [
            '9px',
            {
                lineHeight: '12px'
            }
        ],
        '10': [
            '10px',
            {
                lineHeight: '14px',
                letterSpacing: '0.05008px'
            }
        ],
        '12': [
            '12px',
            {
                lineHeight: '16px',
                letterSpacing: '0.06px'
            }
        ],
        '14': [
            '14px',
            {
                lineHeight: '18px',
                letterSpacing: '0.03504px'
            }
        ],
        '16': [
            '16px',
            {
                lineHeight: 'normal'
            }
        ],
        '18': [
            '18px',
            {
                lineHeight: '24px',
                letterSpacing: '0.13504px'
            }
        ],
        '20': [
            '20px',
            {
                lineHeight: '24px',
                letterSpacing: '0.1px'
            }
        ],
        '24': [
            '24px',
            {
                lineHeight: '32px'
            }
        ],
        '32': [
            '32px',
            {
                lineHeight: '40px'
            }
        ],
        '36': [
            '36px',
            {
                lineHeight: '40px',
                letterSpacing: '4px'
            }
        ],
        '42': [
            '42px',
            {
                lineHeight: '44px',
                letterSpacing: '-0.63008px'
            }
        ],
        '46': [
            '46px',
            {
                lineHeight: '56px',
                letterSpacing: '0.23008px'
            }
        ],
        '13.3333': [
            '13.3333px',
            {
                lineHeight: 'normal'
            }
        ]
    },
    spacing: {
        '12': '24px',
        '15': '30px',
        '20': '40px',
        '29': '58px',
        '32': '64px',
        '40': '80px',
        '162': '324px',
        '1px': '1px',
        '45px': '45px',
        '69px': '69px',
        '353px': '353px'
    },
    borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '16px',
        xl: '24px',
        full: '100px'
    },
    boxShadow: {
        sm: 'rgba(0, 0, 0, 0.125) 0px 1px 4px 0px',
        md: 'rgba(0, 0, 0, 0.2) 0px 7px 7px -5px',
        lg: 'rgba(0, 0, 0, 0.2) 0px 4px 16px 0px'
    },
    screens: {
        '0px': '0px',
        xs: '384px',
        '400px': '400px',
        sm: '696px',
        '567px': '567px',
        md: '769px',
        '856px': '856px',
        '890px': '890px',
        '897px': '897px',
        '935px': '935px',
        lg: '1070px',
        '1199px': '1199px',
        '1200px': '1200px',
        xl: '1280px',
        '1400px': '1400px',
        '1440px': '1440px',
        '1920px': '1920px'
    },
    transitionDuration: {
        '150': '0.15s',
        '200': '0.2s',
        '300': '0.3s',
        '400': '0.4s',
        '500': '0.5s'
    },
    transitionTimingFunction: {
        linear: 'linear',
        default: 'ease'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '1920px'
    }
},
  },
};
