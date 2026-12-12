menuBtn = document.getElementById('menu')
menu = document.getElementById('full-links')
body = document.getElementById('body')

function toggleMenu() {
    if (menuBtn.classList.contains('notshown')) {
        menuBtn.classList.replace('notshown', 'shown')
        menu.classList.replace('hidden', 'flex')
        body.classList.add('overflow-hidden')
    }
    else {
        body.classList.remove('overflow-hidden')
        menuBtn.classList.replace('shown', 'notshown')
        menu.classList.replace('flex', 'hidden')
    }
}