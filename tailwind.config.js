/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{html,ts}",
    ],
    theme: {
        extend: {
            fontFamily: {
                'general': ['General Sans', 'sans-serif'],
                'satoshi': ['Satoshi', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
