export const getNextSibling = (element, selector) => {
  let sibling = element.nextElementSibling

  if (!selector) {
    return sibling
  }

  while (sibling) {
    if (sibling.matches(selector)) {
      return sibling
    }

    sibling = sibling.nextElementSibling
  }
}

export const getPreviousSibling = (element, selector) => {
  let sibling = element.previousElementSibling

  if (!selector) {
    return sibling
  }

  while (sibling) {
    if (sibling.matches(selector)) {
      return sibling
    }

    sibling = sibling.previousElementSibling
  }
}
