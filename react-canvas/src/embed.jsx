import { createRoot } from 'react-dom/client'
import EmbedCanvas from './EmbedCanvas.jsx'
import './embed.css'

/**
 * Nhúng vào trang HTML: WSCanvas.mount(el, host) -> { update(props), destroy() }
 * host: { onSelect, onPane, onMoveStart, onMove, onConnect, onPlus, onCut }
 * update({ graph:{nodes,edges}, run, readOnly, selected, fitKey })
 */
function mount(el, host) {
  const root = createRoot(el)
  let props = { graph: { nodes: [], edges: [] }, run: null, readOnly: false, selected: null, fitKey: 0 }
  return {
    update(p) { props = { ...props, ...p }; root.render(<EmbedCanvas {...props} host={host} />) },
    destroy() { root.unmount() },
  }
}
window.WSCanvas = { mount }
