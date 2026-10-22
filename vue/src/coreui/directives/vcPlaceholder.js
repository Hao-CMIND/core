// Reconstructed from doc/placeholder.md (vanilla/vue_dist/v-c-placeholder.js)
const ownedClasses = new WeakMap()

const updatePlaceholder = (el, { value }) => {
  const options = value ?? {}
  const animation = ['glow', 'wave'].includes(options.animation) ? options.animation : null
  const nextClasses = new Set([animation ? `placeholder-${animation}` : 'placeholder'])

  if (Number.isInteger(options.xs) && options.xs >= 1 && options.xs <= 12) {
    nextClasses.add(`col-${options.xs}`)
  }

  const previousClasses = ownedClasses.get(el) ?? new Set()

  for (const className of previousClasses) {
    if (!nextClasses.has(className)) {
      el.classList.remove(className)
    }
  }

  const addedClasses = new Set()

  for (const className of nextClasses) {
    if (previousClasses.has(className) || !el.classList.contains(className)) {
      el.classList.add(className)
      addedClasses.add(className)
    }
  }

  ownedClasses.set(el, addedClasses)
}

const vCPlaceholder = {
  name: 'c-placeholder',
  mounted: updatePlaceholder,
  updated: updatePlaceholder,
  beforeUnmount(el) {
    for (const className of ownedClasses.get(el) ?? []) {
      el.classList.remove(className)
    }

    ownedClasses.delete(el)
  }
}

export { vCPlaceholder }
