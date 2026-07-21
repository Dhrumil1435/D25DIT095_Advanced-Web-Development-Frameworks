import Header from "../components/Header";
import About from "../components/About";
import Skills from "../components/Skills";
import Footer from "../components/Footer";

function Home() {
  const skills = [
    "Java",
    "React",
    "Spring Boot",
    "MongoDB"
  ];

  return (
    <div className="page-wrapper">
      <div className="home-page-container">
        <Header name="Dhrumil Rana" color="#3B82F6" />
        <About />
        <Skills skillList={skills} />
      </div>
      <Footer email="dhrumil@example.com" />
    </div>
  );
}

export default Home;