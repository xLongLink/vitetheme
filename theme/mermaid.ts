import mermaid from 'mermaid';
import '@fontsource/caveat/latin-600.css';

mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'strict',
    suppressErrorRendering: true,
    look: 'handDrawn',
    handDrawnSeed: 42,
    htmlLabels: false,
    flowchart: { padding: 22, rankSpacing: 72, nodeSpacing: 20, curve: 'bumpX' },
    theme: 'base',
    fontFamily: 'Caveat, cursive',
    themeVariables: {
        darkMode: true,
        fontSize: '24px',
        background: '#090c0e',
        primaryColor: '#101925',
        primaryBorderColor: '#9bbdff',
        primaryTextColor: '#f6f7f9',
        lineColor: '#f6f7f9',
        edgeLabelBackground: '#090c0e'
    }
});

export default mermaid;
