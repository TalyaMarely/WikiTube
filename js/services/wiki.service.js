'use strict'

function getWikiResults(searchTerm) {
    const key = 'wiki-' + searchTerm.toLowerCase()
    const cachedResults = loadFromStorage(key)

    if (cachedResults) {
        console.log('Wikipedia from cache')
        return Promise.resolve(cachedResults)
    }

    const url = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(searchTerm)}&format=json&origin=*&srlimit=5`

    return fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to fetch Wikipedia results')
            }

            return response.json()
        })
        .then(data => {
            const results = data.query.search
            saveToStorage(key, results)
            return results
        })
}