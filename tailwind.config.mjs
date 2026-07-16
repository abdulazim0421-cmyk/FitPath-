import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                zinc: {
                    950: "#0A0A0B",
                }
            },
            backgroundImage: {
                "accent-gradient": "linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)",
            },
        },
    },
    plugins: [],
};
export default config;