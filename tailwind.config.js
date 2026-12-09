/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                // OBSIDIAN SAGE AUTHORITATIVE PALETTE
                'obsidian-bg': '#101210',
                'graphite-surface': '#171A17',
                'charcoal-card': '#1D211D',
                'moss-elevated': '#252A24',
                'soft-ivory': '#E8EAE3',
                'muted-sage-grey': '#A7ADA1',
                'stone-grey': '#777E73',
                'muted-sage': '#A6B98A',
                'soft-olive': '#718B55',

                // Backward-compat aliases mapped to Obsidian Sage
                'off-white': '#E8EAE3',
                'forest-olive': '#718B55',
                'cool-grey': '#A7ADA1',
                'near-black': '#101210',

                // Primary & Brand Tokens
                primary: {
                    DEFAULT: '#A6B98A',
                    dark: '#718B55',
                    light: '#B5C99A',
                    hover: '#B5C99A',
                },
                accent: {
                    DEFAULT: '#A6B98A',
                    selected: '#718B55',
                    stone: '#777E73',
                    grey: '#A7ADA1',
                    ivory: '#E8EAE3',
                },
                surface: {
                    DEFAULT: '#171A17',
                    card: '#1D211D',
                    elevated: '#252A24',
                    background: '#101210',
                },

                // Controlled Semantic Severity Colors (Restrained Precision Cybersecurity)
                severity: {
                    critical: '#D97777',
                    'critical-bg': 'rgba(217, 119, 119, 0.15)',
                    'critical-border': 'rgba(217, 119, 119, 0.35)',
                    high: '#D99465',
                    'high-bg': 'rgba(217, 148, 101, 0.15)',
                    'high-border': 'rgba(217, 148, 101, 0.35)',
                    medium: '#D5B96C',
                    'medium-bg': 'rgba(213, 185, 108, 0.15)',
                    'medium-border': 'rgba(213, 185, 108, 0.35)',
                    low: '#87A9C9',
                    'low-bg': 'rgba(135, 169, 201, 0.15)',
                    'low-border': 'rgba(135, 169, 201, 0.35)',
                    info: '#A6B98A',
                    'info-bg': 'rgba(166, 185, 138, 0.15)',
                    'info-border': 'rgba(166, 185, 138, 0.35)',
                    secure: '#80B49A',
                    'secure-bg': 'rgba(128, 180, 154, 0.18)',
                    'secure-border': 'rgba(128, 180, 154, 0.40)',
                },
            },

            spacing: {
                '18': '4.5rem',
                '22': '5.5rem',
                '26': '6.5rem',
                '30': '7.5rem',
                '34': '8.5rem',
            },

            fontFamily: {
                editorial: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
                serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
                sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
                display: ['Outfit', '"Cormorant Garamond"', 'Plus Jakarta Sans', 'sans-serif'],
                mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
            },

            backgroundImage: {
                'gradient-obsidian-sage': 'linear-gradient(135deg, #101210 0%, #171A17 50%, #252A24 100%)',
                'gradient-sage-olive': 'linear-gradient(135deg, #718B55 0%, #A6B98A 100%)',
                'gradient-glass-card': 'linear-gradient(145deg, rgba(232, 234, 227, 0.05) 0%, rgba(113, 139, 85, 0.08) 100%)',
                'gradient-glass-featured': 'linear-gradient(145deg, rgba(232, 234, 227, 0.08) 0%, rgba(166, 185, 138, 0.15) 100%)',
            },

            boxShadow: {
                'soft': '0 4px 20px -2px rgba(16, 18, 16, 0.45)',
                'hover': '0 20px 40px -15px rgba(16, 18, 16, 0.65)',
                'sage-glow': '0 0 30px rgba(166, 185, 138, 0.35)',
                'olive-glow': '0 0 30px rgba(113, 139, 85, 0.35)',
                'glass-level1': '0 8px 32px 0 rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(235, 240, 230, 0.09) inset',
                'glass-level2': '0 16px 42px -4px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(235, 240, 230, 0.12) inset',
                'glass-level3': '0 28px 64px -8px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(235, 240, 230, 0.16) inset',
            },

            keyframes: {
                'infinite-scroll': {
                    from: { transform: 'translateX(0)' },
                    to: { transform: 'translateX(-50%)' },
                },
                'pulse-subtle': {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.45' },
                },
            },
            animation: {
                'infinite-scroll': 'infinite-scroll 45s linear infinite',
                'pulse-subtle': 'pulse-subtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
        },
    },
    plugins: [],
};
