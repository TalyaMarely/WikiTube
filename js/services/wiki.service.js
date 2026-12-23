'use strict'

function getWikiResults(searchTerm) {
    const url = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(searchTerm)}&format=json&origin=*&srlimit=5`

    return fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to fetch Wikipedia results')
            }

            return response.json()
        })
        .then(data => data.query.search)
}