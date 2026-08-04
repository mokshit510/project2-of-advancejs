import {contactsArr as cA} from './data/data.js'

const patternSearchInput = document.getElementById('pattern-search-input')
const patternSearchSubmit = document.getElementById('pattern-search-submit')
const contactDisplay = document.getElementById('contact-display')

patternSearchSubmit.addEventListener("click", function(){
    contactDisplay.innerHTML = ""
    let simContacts = []
    cA.forEach(function(c){
        const low = c.name.toLowerCase()
        if(low.includes(patternSearchInput.value.toLowerCase())) simContacts.push(c)
    })
    for(let obj of simContacts){
        renderContact(obj)
    }
})

function renderContact(contactObj) {
    const { name, email, phone } = contactObj
    const contactCard = document.createElement('aside')
    contactCard.classList.add('contact-card')
    const nameElem = document.createElement('p')
    const emailElem = document.createElement('p')
    const phoneElem = document.createElement('p')
    nameElem.innerText = name
    emailElem.innerText = email
    phoneElem.innerText = phone
    contactCard.appendChild(nameElem)
    contactCard.appendChild(emailElem)
    contactCard.appendChild(phoneElem)
    contactDisplay.appendChild(contactCard)
}