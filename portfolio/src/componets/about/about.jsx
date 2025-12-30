import React from "react";
import {getImageUrl} from "../../utils";
import styles from "./About.module.css";
export const About =()=>{

     const floatingIcons = [
    getImageUrl("about/flbook.png"),
    getImageUrl("about/light.png"),
    getImageUrl("about/question.png"),
    getImageUrl("about/fltag.png"),
    getImageUrl("about/flvsc.png"),
  ];


    return <section className={styles.container} id="about">
        
        <h2 className={styles.title}>About</h2>
        <div className={styles.content}>
           <div className={styles.Wrap}>
             <img src={getImageUrl("about/fegurine.png")} alt="me"
             className={styles.aboutimg}
            />


                 {floatingIcons.map((icon, i) => (
            <img
              key={i}
              src={icon}
              className={`${styles.floatingIcon} ${styles[`icon${i + 1}`]}`}
              alt="icon"
            />
          ))}
           </div>


            <ul  className={styles.aboutitems}>
                <li  className={styles.aboutitem}>
                    <img src={getImageUrl("about/cursorIcon.png")} alt="cursor" 
                   
                    />

                    <div className={styles.aboutitemtext}>
                        <h3>Frontend Developer</h3>
                        <p>I’m a frontend developer with experience in building interactive and responsive websites.</p>
                    </div>
                </li>
                 <li className={styles.aboutitem} >
                    <img src={getImageUrl("about/backend.png")} alt="cursor" />
                    <div className={styles.aboutitemtext}>
                        <h3>Backend Developer</h3>
                        <p>I’m a backend developer with experience in creating robust and scalable server-side applications.</p>
                    </div>
                </li>

            </ul>
        </div>
        </section>;
}