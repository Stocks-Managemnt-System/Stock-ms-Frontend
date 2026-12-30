import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { StyleProvider } from '@ant-design/cssinjs'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
  
//   <StyleProvider layer>
//   <ConfigProvider>
//     <App />
//   </ConfigProvider>
// </StyleProvider>
)
