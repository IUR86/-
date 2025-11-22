export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="ja">
        <head>
            <meta charset="UTF-8" />
            <script src="https://cdn.tailwindcss.com"></script>
        </head>
        <body>
            {children}
        </body>
        </html>
    )
}