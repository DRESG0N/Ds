// React Theme — extracted from https://www.entel.cl
// Compatible with: Chakra UI, Stitches, Vanilla Extract, or any CSS-in-JS

/**
 * TypeScript type definition for this theme:
 *
 * interface Theme {
 *   colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
    neutral50: string;
    neutral100: string;
    neutral200: string;
    neutral300: string;
    neutral400: string;
    neutral500: string;
    neutral600: string;
    neutral700: string;
    neutral800: string;
 *   };
 *   fonts: {
    body: string;
 *   };
 *   fontSizes: {
    '10': string;
    '12': string;
    '14': string;
    '16': string;
    '18': string;
    '20': string;
    '24': string;
    '32': string;
    '36': string;
    '42': string;
    '46': string;
    '13.3333': string;
 *   };
 *   space: {
    '1': string;
    '24': string;
    '30': string;
    '40': string;
    '45': string;
    '58': string;
    '64': string;
    '69': string;
    '80': string;
    '324': string;
    '353': string;
 *   };
 *   radii: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
    full: string;
 *   };
 *   shadows: {
    sm: string;
    md: string;
    lg: string;
 *   };
 *   states: {
 *     hover: { opacity: number };
 *     focus: { opacity: number };
 *     active: { opacity: number };
 *     disabled: { opacity: number };
 *   };
 * }
 */

export const theme = {
  "colors": {
    "primary": "#002eff",
    "secondary": "#f3f5ff",
    "accent": "#42e8b4",
    "background": "#ffffff",
    "foreground": "#000000",
    "neutral50": "#000000",
    "neutral100": "#0c0c0c",
    "neutral200": "#ffffff",
    "neutral300": "#a4a4a6",
    "neutral400": "#66686c",
    "neutral500": "#d7d7d7",
    "neutral600": "#e9e9e9",
    "neutral700": "#353444",
    "neutral800": "#7c949c"
  },
  "fonts": {
    "body": "'Arial', sans-serif"
  },
  "fontSizes": {
    "10": "10px",
    "12": "12px",
    "14": "14px",
    "16": "16px",
    "18": "18px",
    "20": "20px",
    "24": "24px",
    "32": "32px",
    "36": "36px",
    "42": "42px",
    "46": "46px",
    "13.3333": "13.3333px"
  },
  "space": {
    "1": "1px",
    "24": "24px",
    "30": "30px",
    "40": "40px",
    "45": "45px",
    "58": "58px",
    "64": "64px",
    "69": "69px",
    "80": "80px",
    "324": "324px",
    "353": "353px"
  },
  "radii": {
    "sm": "4px",
    "md": "8px",
    "lg": "16px",
    "xl": "24px",
    "full": "100px"
  },
  "shadows": {
    "sm": "rgba(0, 0, 0, 0.125) 0px 1px 4px 0px",
    "md": "rgba(0, 0, 0, 0.2) 0px 7px 7px -5px",
    "lg": "rgba(0, 0, 0, 0.2) 0px 4px 16px 0px"
  },
  "states": {
    "hover": {
      "opacity": 0.08
    },
    "focus": {
      "opacity": 0.12
    },
    "active": {
      "opacity": 0.16
    },
    "disabled": {
      "opacity": 0.38
    }
  }
};

// MUI v5 theme
export const muiTheme = {
  "palette": {
    "primary": {
      "main": "#002eff",
      "light": "hsl(229, 100%, 65%)",
      "dark": "hsl(229, 100%, 35%)"
    },
    "secondary": {
      "main": "#f3f5ff",
      "light": "hsl(230, 100%, 95%)",
      "dark": "hsl(230, 100%, 83%)"
    },
    "background": {
      "default": "#ffffff",
      "paper": "#002eff"
    },
    "text": {
      "primary": "#000000",
      "secondary": "#002eff"
    }
  },
  "typography": {
    "fontFamily": "'Arial', sans-serif",
    "h1": {
      "fontSize": "32px",
      "fontWeight": "500",
      "lineHeight": "40px"
    },
    "h2": {
      "fontSize": "24px",
      "fontWeight": "400",
      "lineHeight": "32px"
    },
    "h3": {
      "fontSize": "20px",
      "fontWeight": "400",
      "lineHeight": "24px"
    }
  },
  "shape": {
    "borderRadius": 8
  },
  "shadows": [
    "rgba(0, 0, 0, 0.2) 0px 1px 4px 0px",
    "rgba(0, 0, 0, 0.125) 0px 1px 4px 0px",
    "rgba(0, 0, 0, 0.2) 0px 2px 8px 0px",
    "rgba(0, 0, 0, 0.2) 0px 7px 7px -5px",
    "rgba(0, 0, 0, 0.2) 0px 4px 16px 0px"
  ]
};

export default theme;
