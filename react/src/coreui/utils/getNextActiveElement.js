/**
 * Gets the next or previous active element in an array of elements.
 * Source: vanilla/react_dist/components/getNextActiveElement.C3-N7HnI.js
 *
 * @param {Array<any>} list - Array of elements
 * @param {any} activeElement - Currently active element
 * @param {boolean} shouldGetNext - True for next item, false for previous
 * @param {boolean} isCycle - Whether navigation cycles around list bounds
 * @returns {any} Next active element
 */
export const getNextActiveElement = (list, activeElement, shouldGetNext, isCycle) => {
  const listLength = list.length
  let index = list.indexOf(activeElement)

  if (index === -1) {
    return !shouldGetNext && isCycle ? list[listLength - 1] : list[0]
  }

  index += shouldGetNext ? 1 : -1

  if (isCycle) {
    index = (index + listLength) % listLength
  }

  return list[Math.max(0, Math.min(index, listLength - 1))]
}
