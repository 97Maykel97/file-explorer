import closedFolderIcon from '../../assets/icons/folder.svg'
import openFolderIcon from '../../assets/icons/folder-open.svg'
import fileIcon from '../../assets/icons/file.svg'
import styles from './NodeIcon.module.scss'

export default function NodeIcon({ type, open = false, large = false }) {
  const icon = type === 'folder'
    ? (open ? openFolderIcon : closedFolderIcon)
    : fileIcon

  return <img className={`${styles.icon} ${large ? styles.large : ''}`} src={icon} alt="" />
}
