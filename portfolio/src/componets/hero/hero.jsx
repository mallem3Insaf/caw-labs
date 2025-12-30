import React from "react";
import { getImageUrl } from "../../utils";
import styles from "./hero.module.css";
import { Leaf } from "../leaf/leaf";
export const Hero = ()=>{

     const leafImages = [
    getImageUrl("leaf/leaf1.png"),
    getImageUrl("leaf/leaf2.png"),
    getImageUrl("leaf/leaf3.png"),
  ];

    return <section className={styles.container}>
        <div className={styles.content}>
            <h1 className={styles.title}>Hi, I'm Hiba</h1>
            <p className={styles.description}>I’m a full-stack developer with experience in React. Feel free to reach out to learn more !</p>
            <a className={styles.contactBtn} href="mailto:malleminsafhiba@gmail.com">Contact me</a>
        
        </div>
        <img src={getImageUrl("hero/avatar.png")} alt="avatar" className={styles.heroImg}/>

            <div className={styles.topBlur}/>
            <div className={styles.bottomBlur} />


             {Array.from({ length: 8 }).map((_, i) => (
        <Leaf
          key={i}
          src={leafImages[i % leafImages.length]}
          delay={-(Math.random() * 5)}  
          size={30 + Math.random() * 30} 
          left={Math.random() * 100} 
          className={styles.leaf}
        />
      ))}


    </section>;
}