import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLaptopCode, faLayerGroup, faUsers} from '@fortawesome/free-solid-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';



const labelsFirst = [
    "Python",
    "C/C++",
    "MySQL",
    "MongoDB",
    "JavaScript",
    "HTML",
    "CSS",
    "FastAPI",
    "BeautifulSoup",
    "Operating Systems and Networking",
    "Git",
    "GitHub",
    "WiSUN",
    "Simplicity Studio",
];

const labelsSecond = [
    "Web Development",
    "REST APIs",
    "Data Structures & Algorithms",
    "Machine Learning",
    "Agentic AI",
];

const labelsThird = [
    "Teamwork",
    "Time Management",
    "Communication",
    "Problem Solving",
    "Adaptability",
];

function Expertise() {
    return (
    <div className="container" id="expertise">
        <div className="skills-container">
            <h1>Skills</h1>
            <div className="skills-grid">
                <div className="skill">
                    <FontAwesomeIcon icon={faLaptopCode} size="3x"/>
                    <h3>Technical</h3>
                    {/* <p>I have a strong proficiency in the SDLC process and frontend + backend development.</p> */}
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsFirst.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faLayerGroup} size="3x"/>
                    <h3>Areas</h3>
                    {/* <p>Once the application is built, I help clients set up DevOps testing, CI/CD pipelines, and deployment automation to support the successful Go-Live.</p> */}
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsSecond.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faUsers} size="3x"/>
                    <h3>Soft Skills</h3>
                    {/* <p>Stay relevant in the market by leveraging the latest AI models in your projects. I have professional experience building enterprise grade GenAI-enabled solutions to empower intelligent decision making.</p> */}
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsThird.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
}

export default Expertise;