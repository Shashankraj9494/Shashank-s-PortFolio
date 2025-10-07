"use client";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Certificates from "./sections/certificates";
import Achievements from "./sections/Achievements";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

const App = () => {
  return (
    <div className="relative scroll-smooth">
      {/* Navbar */}
      <Navbar />

      {/* Home Section */}
      <section id="home" className="min-h-screen pt-24">
        <Hero />
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen pt-24">
        <About />
      </section>

      {/* Work / Projects Section */}
      <section id="work" className="min-h-screen pt-24">
        <Projects />
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="min-h-screen pt-24">
        <Certificates />
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="min-h-screen pt-24">
        <Achievements />
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen pt-24">
        <Contact />
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
