/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/* Menu show */
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu')
    })
}

/* Menu hidden */
if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu')
    })
}

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav--link')

const linkAction = () =>{
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*=============== ADD SHADOW HEADER ===============*/
const shadowHeader = () =>{
    const header = document.getElementById('header')
    // Add a class if the bottom offset is greater than 50 of the viewport
    this.scrollY >= 50 ? header.classList.add('shadow-header') 
                       : header.classList.remove('shadow-header')
}
window.addEventListener('scroll', shadowHeader)

/*=============== SHOW SCROLL UP ===============*/ 
const scrollUp = () =>{
	const scrollUp = document.getElementById('scroll-up')
    // When the scroll is higher than 350 viewport height, add the show-scroll class to the a tag with the scrollup class
	this.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
						: scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]')
    
const scrollActive = () =>{
  	const scrollDown = window.scrollY

	sections.forEach(current =>{
		const sectionHeight = current.offsetHeight,
			  sectionTop = current.offsetTop - 58,
			  sectionId = current.getAttribute('id'),
			  sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']')

		if(scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight){
			sectionsClass.classList.add('active-link')
		}else{
			sectionsClass.classList.remove('active-link')
		}                                                    
	})
}
window.addEventListener('scroll', scrollActive)

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2000,
    delay: 300,
    // reset: true // Animation repeat //

})

sr.reveal(`.home--data, .about--data, .footer--container`)
sr.reveal(`.home--images`, {delay: 1000 })
sr.reveal(`.home--dam-1`, {delay: 1000, scale:0, rotate: {z:45} })
sr.reveal(`.home--dam-2`, {delay: 1400, scale:0, rotate: {z:45} })
sr.reveal(`.home--dam-3`, {delay: 1400, scale:0, rotate: {z:45} })
sr.reveal(`.home--dam-4`, {delay: 1700, scale:0, rotate: {z:45} })
sr.reveal(`.home--dam-5`, {delay: 1800, scale:0, rotate: {z:45} })
sr.reveal(`.about--img-1`, {delay: 600, origin: 'right' })
sr.reveal(`.about--img-2`, {delay: 800, origin: 'left' })
sr.reveal(`.about--tooltip-1`, {delay: 1600, origin: 'left' })
sr.reveal(`.about--tooltip-2`, {delay: 1800, origin: 'right' })
sr.reveal(`.order--card:nth-child(1)`, { origin: 'right' })
sr.reveal(`.order--card:nth-child(2)`, { origin: 'left' })
sr.reveal(`.order--tooltip-1`, {delay: 800, origin: 'right' })
sr.reveal(`.order--tooltip-2`, {delay: 800, origin: 'left' })
sr.reveal(`.combo--titles`, {origin:'bottom'})
sr.reveal(`.combo--img`, {delay: 1000})
sr.reveal(`.combo--data`, {delay: 1600})
sr.reveal(`.combo--numbers`, {delay: 1600, origin: 'bottom'})
sr.reveal(`.contact--data`, { origin: 'right'})
sr.reveal(`.contact--info`, { origin: 'left'})
sr.reveal(`.contact--img-1`, {delay: 1000, distance:0, scale:0, rotate: {z:-45} })
sr.reveal(`.contact--img-2`, {delay: 1200, distance:0, scale:0, rotate: {z:45} })
sr.reveal(`.contact--dam-1`, {delay: 1400, scale:0, rotate: {z:45} })
sr.reveal(`.contact--dam-3`, {delay: 1400, scale:0, rotate: {z:45} })
sr.reveal(`.contact--dam-2`, {delay: 1800, scale:0, rotate: {z:45} })
sr.reveal(`.contact--dam-4`, {delay: 2000, scale:0, rotate: {z:45} })