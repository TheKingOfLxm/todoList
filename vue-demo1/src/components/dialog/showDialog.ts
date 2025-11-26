import { h, render } from 'vue'
import MyDialog from './myDialog.vue'
const showDialog = (props: object) => {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const vnode = h(MyDialog, {
    ...props,
    visible: true,
    onCancel: () => {
      container.remove()
    },
    onConfirm: () => {
      container.remove()
    },
  })
  render(vnode, container)
}

export default showDialog
