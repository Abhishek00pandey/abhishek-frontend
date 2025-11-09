export default function Footer() {
  return (
    <footer className="w-full mt-12 border-t">
      <div className="max-w-6xl mx-auto px-4 py-6 text-center text-gray-600">
        © {new Date().getFullYear()} Abhishek — All Rights Reserved.
      </div>
    </footer>
  );
}
