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

        <>
            <Header
                name="Dhrumil Rana"
                color="darkblue"
            />

            <About />

            <Skills
                skillList={skills}
            />

            <Footer
                email="dhrumil@example.com"
            />

        </>

    );

}

export default Home;