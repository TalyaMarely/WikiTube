'use strict'

let gModalResolve

function openModal(title, content) {
    const elModal = document.querySelector('.app-modal')

    elModal.querySelector('.modal-title').innerText = title
    elModal.querySelector('.modal-content').innerHTML = content

    return new Promise(resolve => {
        gModalResolve = resolve

        elModal.oncancel = ev => {
            ev.preventDefault()
            closeModal(false)
        }

        elModal.showModal()
    })
}

function closeModal(value) {
    const elModal = document.querySelector('.app-modal')

    elModal.close()
    gModalResolve(value)
    gModalResolve = null
}