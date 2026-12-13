import NodeIcon from './NodeIcon'

export default function FileContent({ selected, onSelectChild }) {
  const isFolder = selected.node.type === 'folder'
  const entries = isFolder ? Object.entries(selected.node.children ?? {}) : []

  if (!isFolder) {
    return (
      <section className="file-content file-preview" aria-live="polite">
        <NodeIcon type="file" />
        <h1>{selected.name}</h1>
        <p>File selected</p>
      </section>
    )
  }

  return (
    <section className="file-content" aria-live="polite">
      <header className="content-header">
        <NodeIcon type="folder" open />
        <div>
          <h1>{selected.name}</h1>
          <p>
            {entries.length} {entries.length === 1 ? 'item' : 'items'}
          </p>
        </div>
      </header>

      {entries.length > 0 ? (
        <div className="content-table" role="list">
          <div className="content-row content-row--head" role="presentation">
            <span>Name</span>
            <span>Type</span>
          </div>

          {entries.map(([name, node]) => {
            const isChildFolder = node.type === 'folder'
            return (
              <button
                className="content-row"
                type="button"
                key={name}
                onClick={() => onSelectChild(name, node)}
                role="listitem"
              >
                <span className="content-name">
                  <NodeIcon type={node.type} />
                  {name}
                </span>
                <span>{isChildFolder ? 'Folder' : 'File'}</span>
              </button>
            )
          })}
        </div>
      ) : (
        <p className="empty-state">This folder is empty.</p>
      )}
    </section>
  )
}
