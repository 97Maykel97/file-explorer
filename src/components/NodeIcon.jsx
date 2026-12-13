import closedFolderIcon from '../assets/icons/folder.svg'
import openFolderIcon from '../assets/icons/folder-open.svg'
import fileIcon from '../assets/icons/file.svg'

export default function NodeIcon({ type, open = false }) {
  const icon = type === 'folder'
    ? (open ? openFolderIcon : closedFolderIcon)
    : fileIcon

  return <img className="node-icon" src={icon} alt="" />
}
