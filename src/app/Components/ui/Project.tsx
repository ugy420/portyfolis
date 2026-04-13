import Image from "next/image";
import styles from './Project.module.css'

export default function Project({source} : {source: string}){
    return (
        <div className={styles.proj}>
           <Image src={source} alt="img" width={500} height={500}></Image>
           <div className={styles.topic}>
                Dzongkha Tracing Application
           </div>
           <div>
            
           </div>
        </div>
    );
}