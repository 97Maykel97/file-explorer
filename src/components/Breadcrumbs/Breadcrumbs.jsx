import styles from './Breadcrumbs.module.scss'

export default function Breadcrumbs({ selected, onNavigate }) {
  const segments = selected.path.split('/')

  return (
    <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
      {segments.map((segment, index) => {
        const path = segments.slice(0, index + 1).join('/')

        return (
          <span className={styles.part} key={path}>
            {index > 0 && <span className={styles.separator}>/</span>}
            <button type="button" onClick={() => onNavigate(path)}>
              {segment}
            </button>
          </span>
        )
      })}
    </nav>
  )
}
