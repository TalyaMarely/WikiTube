'use strict'

function onInit() {
    getVideos('Little Mermaid')
        .then(renderVideos)
        .catch(error => console.log(error))

    getWikiResults('Little Mermaid')
        .then(renderWikiResults)
        .catch(error => console.log(error))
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