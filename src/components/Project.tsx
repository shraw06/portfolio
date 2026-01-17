import React from "react";
import mock01 from '../assets/images/mock01.png';
import mock02 from '../assets/images/mock02.png';
import mock03 from '../assets/images/mock03.png';
import mock04 from '../assets/images/mock04.png';
import mock05 from '../assets/images/mock05.png';
import mock06 from '../assets/images/mock06.png';
import mock07 from '../assets/images/mock07.png';
import mock08 from '../assets/images/mock08.png';
import mock09 from '../assets/images/mock09.png';
import mock10 from '../assets/images/mock10.png';
import '../assets/styles/Project.scss';

function Project() {
    return(
    <div className="projects-container" id="projects">
        <h1>Projects</h1>
        <div className="projects-grid">
            <div className="project">
                <img src={mock10} className="zoom" alt="thumbnail" width="100%"/>
                <a href="https://github.com/shraw06/DocsPlusPlus" target="_blank" rel="noreferrer"><h2>Docs++</h2></a>
                <p>A distributed network file system implemented in C with a centralized name server, multiple storage servers, and concurrent client support</p>
            </div>
            <div className="project">
                <img src={mock09} className="zoom" alt="thumbnail" width="100%"/>
                <a href="https://github.com/shraw06/C-Shell" target="_blank" rel="noreferrer"><h2>C-Shell</h2></a>
                <p>A custom Unix shell implemented in C supporting command execution, piping, redirection, and job control.</p>
            </div>
            <div className="project">
                <a href="https://poojitha376.github.io/final_esw_website/" target="_blank" rel="noreferrer"><img src={mock08} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/shraw06/ESW_WiSun" target="_blank" rel="noreferrer"><h2>RF mapping of Wi-SUN</h2></a>
                <p>Wi-SUN based wireless sensing system with RF mapping, sensor integration, and CoAP endpoints visualized through a custom dashboard.</p>
            </div>
            <div className="project">
                <a href="https://recipedia-8ofv.vercel.app/" target="_blank" rel="noreferrer"><img src={mock07} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/shraw06/Recipedia" target="_blank" rel="noreferrer"><h2>Recipedia</h2></a>
                <p>A full-stack recipe recommendation web app that matches and ranks recipes based on user-provided ingredients and mood, featuring filtering, pagination, and a secure MongoDB-backed FastAPI backend.</p>
            </div>
            <div className="project">
                <img src={mock06} className="zoom" alt="thumbnail" width="100%"/>
                <a href="https://github.com/shraw06/hr-automation-system" target="_blank" rel="noreferrer"><h2>HR Management System</h2></a>
                <p>Unified HR automation system providing a single API to sequentially orchestrate resume screening, onboarding planning, and policy Q&A.</p>
            </div>
            
            <div className="project">
                <img src={mock03} className="zoom" alt="thumbnail" width="100%"/>
                <a href="https://github.com/shraw06/AAD_Error404" target="_blank" rel="noreferrer"><h2>Maximum Flow in Network Study</h2></a>
                <p>Studies and analyzed the different algorithms for maximum flow in a network, plotted graphs by running benchmarks and analyzed the different use cases of the algorithms.</p>
            </div>
            <div className="project">
                <img src={mock05} className="zoom" alt="thumbnail" width="100%"/>
                <h2>Cancer detection application</h2>
                <p>Currently ongoing.</p>
            </div>
            
            
        </div>
    </div>
    );
}

export default Project;