import TreeNode from './TreeNode'

export default function FileTree(props) {
  return (
    <nav className="file-tree" aria-label="File structure">
      <ul className="tree-list">
        <TreeNode {...props} depth={0} />
      </ul>
    </nav>
  )
}
