import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import './assets/main.css'
import showPopOver from './components/popOver/showPopOver'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.directive('popover', (el) => {
  el.classList.add('overflow')
  if (el.scrollWidth > el.clientWidth) {
    showPopOver(el)
  }
})

app.mount('#app')
