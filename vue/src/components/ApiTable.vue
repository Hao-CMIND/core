<template>
  <section v-if="visibleItems.length" class="api-table">
    <h2 id="api">API</h2>
    <template v-for="item in visibleItems" :key="item.name">
      <h3 :id="item.id">{{ item.title }}</h3>
      <p v-if="item.note" class="text-body-secondary">{{ item.note }}</p>

      <template v-if="item.props?.length">
        <h4 class="h6">Props</h4>
        <table class="table table-bordered align-middle">
          <thead>
            <tr>
              <th>屬性</th>
              <th>型別</th>
              <th>預設值</th>
            </tr>
          </thead>
          <tbody v-for="prop in item.props" :key="prop.name" class="api-prop">
            <tr>
              <td>
                <code>{{ toKebab(prop.name) }}</code>
                <div v-if="toKebab(prop.name) !== prop.name" class="small text-body-secondary">
                  {{ prop.name }}
                </div>
              </td>
              <td>
                <code>{{ prop.type }}</code>
              </td>
              <td>
                <code v-if="prop.default !== undefined">{{ prop.default }}</code>
                <span v-else class="text-body-secondary">—</span>
              </td>
            </tr>
            <tr>
              <td colspan="3" class="text-body-secondary">{{ prop.desc }}</td>
            </tr>
          </tbody>
        </table>
      </template>

      <template v-if="item.models?.length">
        <h4 class="h6">v-model</h4>
        <table class="table table-bordered align-middle">
          <thead>
            <tr>
              <th>v-model</th>
              <th>Prop</th>
              <th>事件</th>
              <th>說明</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="model in item.models" :key="model.name">
              <td>
                <code>{{ model.name }}</code>
              </td>
              <td>
                <code>{{ model.prop }}</code>
              </td>
              <td>
                <code>{{ model.event }}</code>
              </td>
              <td>{{ model.desc }}</td>
            </tr>
          </tbody>
        </table>
      </template>

      <template v-if="item.events?.length">
        <h4 class="h6">Events</h4>
        <table class="table table-bordered align-middle">
          <thead>
            <tr>
              <th>事件</th>
              <th>參數</th>
              <th>說明</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="event in item.events" :key="event.name">
              <td>
                <code>{{ event.name }}</code>
              </td>
              <td>
                <code v-if="event.args">{{ event.args }}</code>
                <span v-else class="text-body-secondary">—</span>
              </td>
              <td>{{ event.desc }}</td>
            </tr>
          </tbody>
        </table>
      </template>

      <template v-if="item.slots?.length">
        <h4 class="h6">Slots</h4>
        <table class="table table-bordered align-middle">
          <thead>
            <tr>
              <th>插槽</th>
              <th>說明</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="slot in item.slots" :key="slot.name">
              <td>
                <code>{{ slot.name }}</code>
              </td>
              <td>{{ slot.desc }}</td>
            </tr>
          </tbody>
        </table>
      </template>

      <template v-if="item.exposed?.length">
        <h4 class="h6">Exposed</h4>
        <table class="table table-bordered align-middle">
          <thead>
            <tr>
              <th>名稱</th>
              <th>型別</th>
              <th>說明</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="member in item.exposed" :key="member.name">
              <td>
                <code>{{ member.name }}</code>
              </td>
              <td>
                <code>{{ member.type }}</code>
              </td>
              <td>{{ member.desc }}</td>
            </tr>
          </tbody>
        </table>
      </template>
    </template>
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount, watch } from 'vue'
import { clearApiToc, setApiToc } from '@/composables/useApiToc.js'

/**
 * items: [{
 *   name: 'CAccordion',          // component (or directive, e.g. 'v-c-tooltip') name
 *   note: '...',                 // optional one-line remark (e.g. inheritAttrs: false)
 *   props:   [{ name, type, default?, desc }],   // name as written in the script (camelCase); shown as kebab-case
 *   models:  [{ name, prop, event, desc }],      // v-model / v-model:xxx
 *   events:  [{ name, args?, desc }],
 *   slots:   [{ name, desc }],                   // named slots only (a lone `default` is not listed)
 *   exposed: [{ name, type, desc }]              // members exposed through expose()
 * }]
 * An item with none of the five sections is not rendered.
 */
const props = defineProps({
  items: { type: Array, default: () => [] }
})

const toKebab = name => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

const isDirective = name => name.startsWith('v-')

const visibleItems = computed(() =>
  props.items
    .filter(item => ['props', 'models', 'events', 'slots', 'exposed'].some(key => item[key]?.length))
    .map(item => ({
      ...item,
      id: `api-${item.name.toLowerCase()}`,
      title: isDirective(item.name) ? item.name : `<${item.name} />`
    }))
)

let registered = null

watch(
  visibleItems,
  list => {
    clearApiToc(registered)
    registered = null
    if (!list.length) return
    registered = {
      id: 'api',
      title: 'API',
      level: 2,
      children: list.map(item => ({ id: item.id, title: item.title, level: 3 }))
    }
    setApiToc(registered)
  },
  { immediate: true }
)

onBeforeUnmount(() => clearApiToc(registered))
</script>

<style scoped>
.api-table {
  margin-top: 2rem;
}

.api-table h3 {
  margin-top: 2rem;
}

.api-prop > tr:first-child > td {
  border-bottom-width: 0;
}
</style>
