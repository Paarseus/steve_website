import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Technology from "./components/Technology";
import Capabilities from "./components/Capabilities";
import Architecture from "./components/Architecture";
import Specs from "./components/Specs";
import Community from "./components/Community";
import BuildLog from "./components/BuildLog";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Technology />
        <Capabilities />
        <Architecture />
        <Specs />
        <Community />
        <BuildLog />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
