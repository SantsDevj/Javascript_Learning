const programmerSkills = new WeakMap()

function setSkills(programmer, skills){
    programmerSkills.set(programmer, skills)
}

function getSkills(programmer){
    return programmerSkills.get(programmer)
}

export {setSkills, getSkills}