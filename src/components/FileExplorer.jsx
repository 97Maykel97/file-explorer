import { useState } from 'react'
import Breadcrumbs from './Breadcrumbs'
import FileContent from './FileContent'
import FileTree from './FileTree'

function findNodeByPath(root, path) {
  const segments = path.split('/').slice(1)
  let node = root
  let name = 'root'

  for (const segment of segments) {
    node = node.children?.[segment]
    name = segment

    if (!node) {
      return null
    }
  }

  return { name, node, path }
}

export default function FileExplorer({ structure }) {
  const root = { type: 'folder', children: structure.root }
  const [selected, setSelected] = useState({
    name: 'root',
    node: root,
    path: 'root',
  })
  const [expandedPaths, setExpandedPaths] = useState(() => new Set(['root', 'root/movies']))

  function toggleFolder(path) {
    setExpandedPaths((currentPaths) => {
      const nextPaths = new Set(currentPaths)

      if (nextPaths.has(path)) {
        nextPaths.delete(path)
      } else {
        nextPaths.add(path)
      }

      return nextPaths
    })
  }

  function selectItem(item) {
    setSelected(item)
  }

  function expandFolder(path) {
    setExpandedPaths((currentPaths) => new Set([...currentPaths, path]))
  }

  function navigateTo(path) {
    const item = findNodeByPath(root, path)

    if (item) {
      selectItem(item)

      if (item.node.type === 'folder') {
        expandFolder(path)
      }
    }
  }

  function selectChild(name, node) {
    const item = { name, node, path: `${selected.path}/${name}` }
    selectItem(item)

    if (node.type === 'folder') {
      expandFolder(item.path)
    }
  }

  return (
    <main className="explorer-shell">
      <aside className="sidebar">
        <div className="sidebar-title">EXPLORER</div>
        <FileTree
          name="root"
          node={root}
          path="root"
          expandedPaths={expandedPaths}
          selectedPath={selected.path}
          onSelect={selectItem}
          onToggle={toggleFolder}
        />
      </aside>

      <div className="workspace">
        <Breadcrumbs selected={selected} onNavigate={navigateTo} />
        <FileContent selected={selected} onSelectChild={selectChild} />
      </div>
    </main>
  )
}
