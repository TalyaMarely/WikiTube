'use strict'

const gHistoryKey = 'searchHistory'

function getSearchHistory() {
    return loadFromStorage(gHistoryKey) || []
}

function saveSearchTerm(searchTerm) {
    const history = getSearchHistory()

    if (history.includes(searchTerm)) return

    history.unshift(searchTerm)

    saveToStorage(gHistoryKey, history)
}

function clearSearchHistory() {
    saveToStorage(gHistoryKey, [])
}