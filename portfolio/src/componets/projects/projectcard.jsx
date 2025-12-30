import React from "react";
import { getImageUrl } from "../../utils";
import styles from "./projectcard.module.css"


export const ProjectCard = ({
 project :{title, imgSrc, description, technology, source},
})=>{
    return (
    <div className={styles.container}>
        <img className={styles.image} src={getImageUrl(imgSrc)} alt={`Image of${title}`} />
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <ul className={styles.skills}>
            {technology.map((techno, id)=>{
           return( <li key={id} className={styles.skill}>{techno}</li>);
            })}
        </ul>
        
        <div className={styles.links}>
        <a 
        className={styles.link}
         href={source}>Source</a>
        </div>
    </div>
                    
 );
};