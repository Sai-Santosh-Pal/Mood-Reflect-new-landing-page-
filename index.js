menuBtn = document.getElementById('menu')
menu = document.getElementById('full-links')
body = document.getElementById('body')

function toggleMenu() {
    if (menuBtn.classList.contains('notshown')) {
        body.classList.add('overflow-hidden')
        menuBtn.classList.replace('notshown', 'shown')
        menu.classList.replace('hidden', 'flex')
        menu.classList.remove('slideout')
        menu.classList.add('slide')
    }
    else {
        menu.classList.remove('slide')
        menu.classList.add('slideout')
        body.classList.remove('overflow-hidden')
        menuBtn.classList.replace('shown', 'notshown')
        // menu.classList.replace('flex', 'hidden')
    }
}

function featureClick(which) {
    id = "item" + which
    item = document.getElementById(id)
    item.add('highlight')
}