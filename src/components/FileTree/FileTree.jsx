import TreeNode from '../TreeNode/TreeNode'
import styles from './FileTree.module.scss'

export default function FileTree(props) {
  return (
    <nav className={styles.tree} aria-label="File structure">
      <ul className={styles.list}>
        <TreeNode {...props} depth={0} />
      </ul>
    </nav>
  )
}
