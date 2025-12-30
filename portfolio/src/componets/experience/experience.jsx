import React from "react";

import styles from "./experience.module.css"
import skills from "../../data/skills.json";
import history from "../../data/history.json";
import { getImageUrl } from "../../utils";

export const Experience =()=>{
    return( 
    <section className={styles.container} id="experience">
        <h2 className={styles.title}>Skills & Technologies</h2>
        <div className={styles.content}>
            <div className={styles.skills}>{
                skills.map((skill, id)=>{
                    return( 
                    <div className={styles.skill} key={id}> 
                            <div className={styles.skillimg}>
                                <img src={getImageUrl(skill.imgSrc)} alt={skill.title} />
                            </div>
                            <p>{skill.title}</p>
                    </div>
                    );
                })}
                 </div>
            <ul className={styles.history}>{
                history.map((historyitem, id)=>{
                    return (
                        
                    <li className={styles.historyitem} key={id}>
                        <div className={styles.historydetails}>
                            
                           
                            <ul>
                                {historyitem.experiences.map((experience, id)=>{
                                return <li key={id}>{experience}</li>
                                
                            })}
                            </ul>
                        </div>
                    </li>
                    );
                })
                }</ul>
        </div>

    </section>);
    
}