const subTitle = document.querySelector(".sub-title")
const skills = ['FrontEnd Developer', 'Backend Developer', 'Video Editor']
let skillIndex = 0

function updateSubTitle() {
    subTitle.innerText = skills[skillIndex]
    subTitle.style.setProperty('--length', skills[skillIndex].length)

    setTimeout(() => {
        skillIndex = skillIndex < skills.length - 1 ? skillIndex + 1 : 0
        updateSubTitle()
    }, 3000);
}

updateSubTitle()