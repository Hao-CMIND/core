import { h } from 'vue'
import CChip from '../components/CChip.vue'

export const buildChips = (chips = []) =>
  chips.map(chip => {
    if (typeof chip === 'string') {
      return h(CChip, { value: chip, key: chip }, { default: () => chip })
    }
    const { value, label, ...rest } = chip
    return h(CChip, { value, key: value, ...rest }, { default: () => label ?? value })
  })

export default buildChips
