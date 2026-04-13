import Project from "./ui/Project";
import style from './Projects.module.css'

export default function Projects(){
    return(
    <div className={style.container}>
        <div className="title" id="projects">
            <span>
                <a href="#projects">#</a>
            </span>
            Things I have worked on
        </div>
        <div className="content">
            <Project source="/express.svg"/>

        </div>
    </div>
    )
}