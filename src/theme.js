import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        lightgreen: { main: '#7EB693' },
        lightblue: { main: '#274C5B' },
        lightbrown: { main: '#D4D4D4' },
        yellow: { main: '#EFD372' },
        brown: { main: '#EFF6F1' },
        lightblack: { main: '#525C60' },
        background: { default: '#F9F8F8' },
        bluegray: { main: '#274c5b' },
    },
    typography: {
        fontFamily: 'Roboto, sans-serif',
        h1: { fontSize: '2.5rem' },
        body1: { fontSize: '1rem' },
    },
});

export default theme;