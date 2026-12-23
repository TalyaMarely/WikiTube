'use strict'

function getVideos(searchTerm) {
    const key = 'youtube-' + searchTerm.toLowerCase()
    const cachedVideos = loadFromStorage(key)

    if (cachedVideos) {
        console.log('YouTube from cache')
        return Promise.resolve(cachedVideos)
    }

    const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&videoEmbeddable=true&type=video&maxResults=5&key=${gYoutubeApiKey}&q=${encodeURIComponent(searchTerm)}`

    return fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to fetch videos')
            }

            return response.json()
        })
        .then(data => {
            saveToStorage(key, data.items)
            return data.items
        })
}