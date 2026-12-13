import NodeIcon from './NodeIcon'
import chevronIcon from '../assets/icons/chevron-right.svg'

/**
 * Renders one node and recursively renders children of an open folder.
 * This is a depth-first search (DFS) traversal.
 *
 * 1. Render the current file or folder.
 * 2. If it is an open folder, iterate over children.
 * 3. Render TreeNode again for every child.
 */
export default function TreeNode({
  name,
  node,
  path,
  depth,
  expandedPaths,
  selectedPath,
  onSelect,
  onToggle,
}) {
  const isFolder = node.type === 'folder'
  const isOpen = expandedPaths.has(path)
  const isSelected = selectedPath === path

  function handleClick() {
    onSelect({ name, node, path })

    if (isFolder) {
      onToggle(path)
    }
  }

  return (
    <li className="tree-node">
      <button
        type="button"
        className={`tree-row ${isSelected ? 'tree-row--selected' : ''}`}
        style={{ '--depth': depth }}
        onClick={handleClick}
        aria-expanded={isFolder ? isOpen : undefined}
      >
        {isFolder ? (
          <img
            className={`chevron ${isOpen ? 'chevron--open' : ''}`}
            src={chevronIcon}
            alt=""
          />
        ) : (
          <span className="tree-spacer" />
        )}

        <NodeIcon type={node.type} open={isOpen} />
        <span className="tree-name">{name}</span>
      </button>

      {isFolder && isOpen && (
        <ul className="tree-children">
          {Object.entries(node.children ?? {}).map(([childName, childNode]) => (
            <TreeNode
              key={`${path}/${childName}`}
              name={childName}
              node={childNode}
              path={`${path}/${childName}`}
              depth={depth + 1}
              expandedPaths={expandedPaths}
              selectedPath={selectedPath}
              onSelect={onSelect}
              onToggle={onToggle}
            />
          ))}
        </ul>
      )}
    </li>
  )
}
