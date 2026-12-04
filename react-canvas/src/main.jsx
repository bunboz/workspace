import React from 'react'
import { createRoot } from 'react-dom/client'
import TemplateCanvas from './TemplateCanvas.jsx'
import './styles.css'

// Trang thử: dev nối `value`/`onChange` vào API của Workspace.
createRoot(document.getElementById('root')).render(
  <TemplateCanvas onChange={(tpl) => (window.__template = tpl)} />
)
