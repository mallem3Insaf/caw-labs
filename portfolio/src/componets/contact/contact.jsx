import React from "react";
import styles from "./contact.module.css";
import { getImageUrl } from "../../utils";

export const Contact =()=>{
    return(
        <footer className={styles.container} id="contact">
           <div className={styles.text}>
            <h2>Contact</h2>
            <p>feel free to reach out!</p>
           </div>
           
           <ul className={styles.links}>
            <li className={styles.link}>
                <img src={getImageUrl("contact/email.png")} alt="emailicon" className={styles.icon} />
                <a href="mailto:malleminsafhiba@gmail.com">malleminsafhiba@gmail.com</a>

            </li>
            <li className={styles.link}>
                <img src={getImageUrl("contact/linkdin.png")} alt="linkdinicon" className={styles.icon} />
                <a href="https://www.linkedin.com/in/insaf-hibat-errehmane-mallem-b44056398">linkedin.com/insaf-hibat-errehmane-mallem</a>

            </li>
            <li className={styles.link}>
                <img src={getImageUrl("contact/github.png")} alt="githubicon" className={styles.icon} />
                <a href="https://github.com/mallem3Insaf">github.com/mallem3Insaf</a>

            </li>
           </ul>

        </footer>
    );
}
