const MAX_UID = 1_000_000

// NOTE: this chunk (useUniqueId.Zt2HrLEH.js) is missing from vue/dist — reconstructed
// from the equivalent getUID() helper in js/src/util/index.js.
export const useUniqueId = prefix => {
  const getUID = () => {
    let uid

    do {
      uid = `${prefix}${Math.floor(Math.random() * MAX_UID)}`
    } while (document.getElementById(uid))

    return uid
  }

  return { getUID }
}
