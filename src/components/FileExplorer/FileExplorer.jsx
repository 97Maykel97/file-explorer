import { useState } from 'react'
import Breadcrumbs from '../Breadcrumbs/Breadcrumbs'
import FileContent from '../FileContent/FileContent'
import FileTree from '../FileTree/FileTree'
import styles from './FileExplorer.module.scss'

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

  function selectAndExpand(item) {
    setSelected(item)

    // Expand every parent so the selected item is visible in the tree.
    const segments = item.path.split('/')
    const folderCount = item.node.type === 'folder' ? segments.length : segments.length - 1

    setExpandedPaths((currentPaths) => {
      const nextPaths = new Set(currentPaths)

      for (let index = 0; index < folderCount; index++) {
        nextPaths.add(segments.slice(0, index + 1).join('/'))
      }

      return nextPaths
    })
  }

  function navigateTo(path) {
    const item = findNodeByPath(root, path)

    if (item) {
      selectAndExpand(item)
    }
  }

  function selectChild(name, node) {
    const item = { name, node, path: `${selected.path}/${name}` }
    selectAndExpand(item)
  }

  return (
    <main className={styles.explorer}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarTitle}>EXPLORER</div>
        <FileTree
          name="root"
          node={root}
          path="root"
          expandedPaths={expandedPaths}
          selectedPath={selected.path}
          onSelect={setSelected}
          onToggle={toggleFolder}
        />
      </aside>

      <div className={styles.workspace}>
        <Breadcrumbs selected={selected} onNavigate={navigateTo} />
        <FileContent selected={selected} onSelectChild={selectChild} />
      </div>
    </main>
  )
}
