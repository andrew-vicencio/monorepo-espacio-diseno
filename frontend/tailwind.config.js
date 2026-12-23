/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: [`./src/app/**/*.{js,jsx,ts,tsx}`, `./src/components/**/*.{js,jsx,ts,tsx}`],
    theme: {
        extend: {
            fontFamily: {
                montserrat: ["var(--font-montserrat)", "sans-serif"],
                "source-sans": ["var(--font-source-sans)", "sans-serif"],
            },
            colors: {
                "espacio-red": "rgb(var(--espacio-red) / <alpha-value>)",
                cta: "rgb(var(--cta) / <alpha-value>)",
                "espacio-black": "rgb(var(--espacio-black) / <alpha-value>)",
                "espacio-green": "#68be5e",
                "mid-grey": "rgb(var(--mid-grey) / <alpha-value>)",
                "light-grey": "#999",
                "dark-grey": "rgb(var(--dark-grey) / <alpha-value>)",
                charcoal: "rgb(var(--charcoal) / <alpha-value>)",
                "iced-green": "rgb(var(--iced-green) / <alpha-value>)",
                nude: "rgb(var(--nude) / <alpha-value>)",
                nav: "rgb(var(--nav) / <alpha-value>)",
                line: {
                    DEFAULT: "rgb(var(--line) / <alpha-value>)",
                    strong: "rgb(var(--line-strong) / <alpha-value>)",
                },
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                card: {
                    DEFAULT: "hsl(var(--card))",
                    foreground: "hsl(var(--card-foreground))",
                },
                popover: {
                    DEFAULT: "hsl(var(--popover))",
                    foreground: "hsl(var(--popover-foreground))",
                },
                primary: {
                    DEFAULT: "hsl(var(--primary))",
                    foreground: "hsl(var(--primary-foreground))",
                },
                secondary: {
                    DEFAULT: "hsl(var(--secondary))",
                    foreground: "hsl(var(--secondary-foreground))",
                },
                muted: {
                    DEFAULT: "hsl(var(--muted))",
                    foreground: "hsl(var(--muted-foreground))",
                },
                accent: {
                    DEFAULT: "hsl(var(--accent))",
                    foreground: "hsl(var(--accent-foreground))",
                },
                destructive: {
                    DEFAULT: "hsl(var(--destructive))",
                    foreground: "hsl(var(--destructive-foreground))",
                },
                border: "hsl(var(--border))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                chart: {
                    1: "hsl(var(--chart-1))",
                    2: "hsl(var(--chart-2))",
                    3: "hsl(var(--chart-3))",
                    4: "hsl(var(--chart-4))",
                    5: "hsl(var(--chart-5))",
                },
            },
            // Dark mode needs a deeper green for fills.
            backgroundColor: {
                "espacio-green": "rgb(var(--espacio-green-fill) / <alpha-value>)",
            },
            ringOffsetColor: {
                DEFAULT: "hsl(var(--background))",
            },
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 2px)",
                sm: "calc(var(--radius) - 4px)",
            },
            keyframes: {
                marquee: {
                    from: { transform: "translateX(0)" },
                    to: { transform: "translateX(-50%)" },
                },
            },
            animation: {
                marquee: "marquee 40s linear infinite",
            },
        },
    },
    plugins: [require("@tailwindcss/typography"), require("tailwindcss-animate")],
};
