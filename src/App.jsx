import Navbar from "./components/navbar";
import Hero from "./components/hero";
import Features from "./components/features";
import ContactForm from "./components/contactForm";
import Footer from "./components/footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
