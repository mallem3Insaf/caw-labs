import { useState } from 'react';

import styles from "./App.module.css";
import { Navbar } from "./componets/Navbar/Navbar";
import { Hero } from './componets/hero/hero';
import { About } from './componets/about/about';
import { Experience } from './componets/experience/experience';
import { Projects } from './componets/projects/projects';
import { Contact } from './componets/contact/contact';

function App() {


  return (
    <>
      <div className={styles.App}>
        <Navbar />
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </div>
    </>
  );
}

export default App;
