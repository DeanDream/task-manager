import { useFilter } from '../../../hooks/useFilter';
import { CATEGORY_LIST } from '../../../utils/constants';
import styles from './CategoryFilter.module.css';

export function CategoryFilter() {
  const { activeCategories, selectCategory, showAllCategories, isAllSelected } = useFilter();

  return (
    <div className={styles.filter}>
      <button
        className={`${styles.btn} ${isAllSelected ? styles.active : ''}`}
        onClick={showAllCategories}
      >
        全部
      </button>
      {CATEGORY_LIST.map((cat) => (
        <button
          key={cat.id}
          className={`${styles.btn} ${!isAllSelected && activeCategories.has(cat.id) ? styles.active : ''}`}
          style={{ '--cat-color': cat.colorVar, '--cat-bg': cat.bgVar } as React.CSSProperties}
          onClick={() => selectCategory(cat.id)}
        >
          {cat.emoji} {cat.label}
        </button>
      ))}
    </div>
  );
}
