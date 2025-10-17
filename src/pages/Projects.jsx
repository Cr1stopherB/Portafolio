import '../styles/pages/projects.css';
import Header from '../components/molecules/Header';

import reactWebp from '../assets/img/reactIcon.webp'
import viteIcon from '../assets/img/viteIcon.webp'
import mysqlIcon from '../assets/img/mysqlIcon.webp'
import springBootIcon from '../assets/img/springBootIcon.webp'
import javaIcon from '../assets/img/javaIcon.webp'

import htmlIcon from '../assets/img/htmlIcon.webp'
import cssIcon from '../assets/img/cssIcon.webp'
import JSIcon from '../assets/img/JS.webp'


import goIcon from '../assets/img/goIcon.webp'
import pythonIcon from '../assets/img/pythonIcon.webp'

function Projects() {
  return (
    <div className="projects">
      <Header />
      <section className="projects-section">
        <h2>Mis Proyectos</h2>
        <div className="project-card">
          <img src={reactWebp} alt="React" className="language-img" />+
          <img src={viteIcon} alt="Vite" className="language-img"/>
          <p>Un sitio web dinámico creado con React y Vite para mostrar mis habilidades.</p>
          <a href="https://github.com/Cr1stopherB/portafolio" target="_blank" rel="noopener noreferrer">Ver en GitHub</a>
        </div>

        <div className="project-card">
          <img src={mysqlIcon} alt="MySql" className="language-img" />+
          <img src={springBootIcon} alt="SpringBoot" className="language-img"/>
          <p>En el desarrollo de mi proyecto universitario, implementé una API RESTful utilizando Spring Boot como framework principal, con MySQL como sistema de gestión de base de datos relacional. La arquitectura seguía el patrón MVC, donde Spring Boot facilitó la creación de endpoints robustos y MySQL garantizó la persistencia confiable de los datos.</p>
          <p>No disponible en GitHub</p>
        </div>

        <div className="project-card">
          <img src={goIcon} alt="Go" className="language-img" />
          <p>Utilicé el lenguaje Go para desarrollar una aplicación de línea de comandos que procesaba archivos de texto. Aprendí los fundamentos de Go, aprovechando su sintaxis simple y su potente biblioteca estándar para crear una herramienta eficiente y de alto rendimiento.</p>
          <p>No disponible en GitHub</p>
        </div>

        <div className="project-card">
          <img src={pythonIcon} alt="Python" className="language-img" />
          <p>En mi proyecto universitario, utilicé Python para desarrollar una aplicación de procesamiento de datos que analizaba información académica. Aproveché la simplicidad y legibilidad del lenguaje junto con sus potentes bibliotecas para crear una solución eficiente y escalable.</p>
          <p>No disponible en GitHub</p>
        </div>

        <div className="project-card">
          <img src={javaIcon} alt="Java" className="language-img" />
          <p>He trabajado con Java en el desarrollo de aplicaciones backend robustas y escalables, aplicando principios de POO y mejores prácticas de desarrollo. Utilicé el ecosistema Java para crear soluciones empresariales con alto rendimiento y mantenibilidad.</p>
          <p>No disponible en GitHub</p>
        </div>

        <div className="project-card">
          <img src={htmlIcon} alt="Html, css y JavaScript" className="language-img" />+
          <img src={cssIcon} alt="Html, css y JavaScript" className="language-img" />+
          <img src={JSIcon} alt="Html, css y JavaScript" className="language-img" />
          <p>Desarrollo interfaces web modernas y responsive utilizando HTML5, CSS3 y JavaScript ES6+. Creo experiencias de usuario intuitivas y dinámicas, aplicando las mejores prácticas de desarrollo frontend y diseño web.</p>
          <a href="https://github.com/Cr1stopherB/eFarmaNet" target="_blank" rel="noopener noreferrer">Ver en GitHub</a>
        </div>
      </section>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Christopher - Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default Projects;