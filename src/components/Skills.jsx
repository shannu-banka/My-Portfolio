function Skills(){
    const skills=['Python','GenAI','DSA','HTML','CSS','PHP','MySQL'];
    return(
        <section>
            <h2>
                Skills
            </h2>
            <ul className="skills">
                {skills.map((skill)=>(
                    <li key={skill}>{skill}</li>
                ))}
            </ul>
        </section>
    )
}
export default Skills