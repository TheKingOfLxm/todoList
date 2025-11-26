import { h, render } from 'vue'
import PopOver from './popOver.vue'

const showPopOver = (props: Element) => {
  const container = document.createElement('div')
  props.appendChild(container)
  const vnode = h(PopOver, {
    props,
  })
  render(vnode, container)
}

export default showPopOver
