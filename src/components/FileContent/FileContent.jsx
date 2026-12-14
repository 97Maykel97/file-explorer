import NodeIcon from '../NodeIcon/NodeIcon'
import styles from './FileContent.module.scss'

export default function FileContent({ selected, onSelectChild }) {
  const isFolder = selected.node.type === 'folder'
  const entries = isFolder ? Object.entries(selected.node.children ?? {}) : []

  if (!isFolder) {
    return (
      <section className={`${styles.content} ${styles.preview}`} aria-live="polite">
        <NodeIcon type="file" large />
        <h1>{selected.name}</h1>
        <p>File selected</p>
      </section>
    )
  }

  return (
    <section className={styles.content} aria-live="polite">
      <header className={styles.header}>
        <NodeIcon type="folder" open large />
        <div>
          <h1>{selected.name}</h1>
          <p>
            {entries.length} {entries.length === 1 ? 'item' : 'items'}
          </p>
        </div>
      </header>

      {entries.length > 0 ? (
        <div className={styles.table} role="list">
          <div className={`${styles.row} ${styles.heading}`} role="presentation">
            <span>Name</span>
            <span>Type</span>
          </div>

          {entries.map(([name, node]) => {
            const isChildFolder = node.type === 'folder'
            return (
              <button
                className={styles.row}
                type="button"
                key={name}
                onClick={() => onSelectChild(name, node)}
                role="listitem"
              >
                <span className={styles.name}>
                  <NodeIcon type={node.type} />
                  {name}
                </span>
                <span>{isChildFolder ? 'Folder' : 'File'}</span>
              </button>
            )
          })}
        </div>
      ) : (
        <p className={styles.empty}>This folder is empty.</p>
      )}
    </section>
  )
}
