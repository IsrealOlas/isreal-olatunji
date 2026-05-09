import { Toaster } from "@/components/ui/sonner";
import { About } from "./components/About";
import { ContactForm } from "./components/ContactForm";
import { Education } from "./components/Education";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { LearningResources } from "./components/LearningResources";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { SOCVisual } from "./components/SOCVisual";
import { Services } from "./components/Services";
import { Skills } from "./components/Skills";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Education />
        <SOCVisual />
        <LearningResources />
        <ContactForm />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
