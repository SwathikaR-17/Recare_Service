
import "./globals.css";

export const metadata = {
  title: "Perfect Recare Services | Electronics Repair in Hyderabad",
  description:
    "Perfect Recare Services provides air conditioner, refrigerator, washing machine and electronics repair solutions in Hyderabad. Contact us for doorstep service.",
  keywords: [
    "Perfect Recare Services",
    "AC repair Hyderabad",
    "Washing machine repair Hyderabad",
    "Refrigerator repair Hyderabad",
    "Electronics repair",
    "AC installation Hyderabad",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
