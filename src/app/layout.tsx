import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
	title: "tabs",
	description:
		"Pay or make them pay your Tabs keeps track of who paid for what—so you can stop guessing and start settling. No spreadsheets, just vibes.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en'>
			<body className='antialiased'>{children}</body>
		</html>
	);
}
