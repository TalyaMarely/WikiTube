'use strict'

function onInit() {
    renderSearchHistory()
    searchTopic('Little Mermaid')
}

function onSearch(ev) {
    ev.preventDefault()

    const elInput = document.querySelector('.search-form input')
    const searchTerm = elInput.value.trim()

    if (!searchTerm) return

    searchTopic(searchTerm)
}

function searchTopic(searchTerm) {
    const elBtn = document.querySelector('.search-form button')

    if (elBtn.disabled) return

    elBtn.disabled = true
    elBtn.innerText = 'Searching...'
    elBtn.classList.add('loading')

    Promise.all([
        getVideos(searchTerm),
        getWikiResults(searchTerm)
    ])
        .then(results => {
            renderVideos(results[0])
            renderWikiResults(results[1])

            saveSearchTerm(searchTerm)
            renderSearchHistory()
        })
        .catch(error => console.log(error))
        .finally(() => {
            elBtn.disabled = false
            elBtn.innerText = 'Search'
            elBtn.classList.remove('loading')
        })
}

function renderVideos(videos) {
    const elVideosContainer = document.querySelector('.videos-container')

    const strHTMLs = videos.map(video => {
        return `
            <article class="video-card"
                onclick="onSelectVideo('${video.id.videoId}')">
                <img src="${video.snippet.thumbnails.medium.url}" alt="Video thumbnail">
                <h3>${video.snippet.title}</h3>
            </article>
        `
    })

    elVideosContainer.innerHTML = strHTMLs.join('')

    if (videos.length) {
        onSelectVideo(videos[0].id.videoId)
    }
}

function onSelectVideo(videoId) {
    renderPlayer(videoId)
}

function renderPlayer(videoId) {
    const elPlayerContainer = document.querySelector('.player-container')

    elPlayerContainer.innerHTML = `
        <iframe
            src="https://www.youtube.com/embed/${videoId}"
            title="YouTube video player"
            allowfullscreen>
        </iframe>
    `
}

function renderWikiResults(results) {
    const elWikiContainer = document.querySelector('.wiki-container')

    const strHTMLs = results.map(result => {
        return `
            <article class="wiki-card">
                <h3>${result.title}</h3>
                <p>${result.snippet}</p>
                <a href="https://en.wikipedia.org/?curid=${result.pageid}"
                    target="_blank" rel="noopener noreferrer">
                    Read more
                </a>
            </article>
        `
    })

    elWikiContainer.innerHTML = strHTMLs.join('')
}

function renderSearchHistory() {
    const history = getSearchHistory()
    const elHistoryContainer = document.querySelector('.history-container')

    elHistoryContainer.innerHTML = ''

    history.forEach(searchTerm => {
        const elBtn = document.createElement('button')

        elBtn.innerText = searchTerm
        elBtn.onclick = () => onHistorySearch(searchTerm)

        elHistoryContainer.appendChild(elBtn)
    })
}

function onHistorySearch(searchTerm) {
    const elInput = document.querySelector('.search-form input')

    elInput.value = searchTerm
    searchTopic(searchTerm)
}

function onClearHistory() {
    openModal(
        'Clear History',
        '<p>Are you sure you want to clear your search history?</p>'
    )
        .then(isConfirmed => {
            if (!isConfirmed) return

            clearSearchHistory()
            renderSearchHistory()
        })
}

function onModalConfirm() {
    closeModal(true)
}

function onModalCancel() {
    closeModal(false)
}

function onChangeTheme() {
    openModal(
        'Change Theme',
        '<input type="color" class="theme-color" value="#ffffff">'
    )
        .then(isConfirmed => {
            if (!isConfirmed) return

            const elColor = document.querySelector('.theme-color')

            document.body.style.backgroundColor = elColor.value
        })
}

function onToggleTheme() {
    document.body.style.backgroundColor = ''
    document.body.classList.toggle('dark-mode')

    const elBtn = document.querySelector('.dark-mode-btn')

    if (document.body.classList.contains('dark-mode')) {
        elBtn.innerText = '☀️ Light Mode'
    } else {
        elBtn.innerText = '🌙 Dark Mode'
    }
}