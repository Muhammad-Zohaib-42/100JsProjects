const month = document.querySelector(".month")
const date = document.querySelector(".date")
const day = document.querySelector(".day")
const year = document.querySelector(".year")

const dateInstance = new Date()

const months = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december']
const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']

date.innerText = dateInstance.getDate()
month.innerText = months[dateInstance.getMonth()]
day.innerText = days[dateInstance.getDay()]
year.innerText = dateInstance.getFullYear()