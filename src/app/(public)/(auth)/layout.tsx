import "./auth-styles.css";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="h-screen w-full overflow-hidden auth-page">
      {children}
    </div>
  );
}
