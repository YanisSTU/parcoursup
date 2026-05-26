const STORAGE_KEY = 'psup_selections'

function createStore() {
  const listeners = new Set()
  let state = { selections: loadFromStorage() }

  function loadFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.selections))
    } catch {}
  }

  function emit() {
    listeners.forEach(fn => fn(state))
  }

  return {
    subscribe(fn) {
      listeners.add(fn)
      return () => listeners.delete(fn)
    },

    getState() {
      return state
    },

    getSelections() {
      return state.selections
    },

    has(id) {
      return state.selections.some(f => f.id === id)
    },

    add(formation) {
      if (this.has(formation.id)) return
      if (state.selections.length >= 5) return
      state = { ...state, selections: [...state.selections, formation] }
      persist()
      emit()
    },

    remove(id) {
      state = { ...state, selections: state.selections.filter(f => f.id !== id) }
      persist()
      emit()
    },

    clear() {
      state = { ...state, selections: [] }
      persist()
      emit()
    },

    count() {
      return state.selections.length
    },
  }
}

const store = createStore()
export default store
