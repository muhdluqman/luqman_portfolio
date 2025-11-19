import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />

      <Hero />
      <Projects />

      {/* Add Contact section anchor */}
      <section id="contact" className="py-20 text-center text-gray-300">
        <h2 className="text-4xl font-bold mb-6">Contact Me</h2>
        <p>Drop me an email at: <span className="text-purple-400">muhdluqmann89@gmail.com</span></p>
      </section>

      <Footer />
    </main>
  );
}
