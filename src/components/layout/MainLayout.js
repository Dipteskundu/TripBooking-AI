export default function MainLayout({ children }) {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-8 flex-1 flex flex-col">
      {children}
    </div>
  );
}

