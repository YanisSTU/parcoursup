import { component } from 'riot'
import App from './components/app.riot'
import 'leaflet/dist/leaflet.css'
import './styles/main.css'

component(App)(document.getElementById('root'), {})
