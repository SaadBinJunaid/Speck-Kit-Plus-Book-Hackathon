import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useColorMode} from '@docusaurus/theme-common';
import styles from './ModuleCard.module.css';

interface ModuleCardProps {
  title: string;
  description?: string;
  link: string;
  icon?: string;
  color?: string;
}

// SVG Icons
const Icons = {
  introduction: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
      <polyline points="10 9 9 9 8 9"/>
    </svg>
  ),
  robot: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="7" width="18" height="13" rx="2"/>
      <circle cx="9" cy="12" r="1"/>
      <circle cx="15" cy="12" r="1"/>
      <path d="M5 17h14"/>
      <path d="M12 17v-3"/>
      <path d="M8 21v-4 0"/>
      <path d="M16 21v-4 0"/>
    </svg>
  ),
  digitalTwin: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
      <line x1="8" y1="21" x2="16" y2="21"/>
      <line x1="12" y1="17" x2="12" y2="21"/>
      <path d="M4 7h16"/>
      <path d="M8 7v2"/>
      <path d="M16 7v2"/>
      <path d="M4 11h16"/>
    </svg>
  ),
  perception: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  ),
  intelligence: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4.5v15m0-15L8 9l4 4.5 4-4.5-4-4.5z"/>
      <path d="M12 19.5v0"/>
      <path d="m6 16.5-2 1.5"/>
      <path d="m18 16.5 2 1.5"/>
      <path d="M6 12 4 9"/>
      <path d="m18 12 2-3"/>
      <path d="m6 7.5-2-1.5"/>
      <path d="m18 7.5 2-1.5"/>
    </svg>
  ),
  default: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
      <polyline points="10 9 9 9 8 9"/>
    </svg>
  )
};

const ModuleCard: React.FC<ModuleCardProps> = ({
  title,
  description,
  link,
  icon = 'default',
  color = 'purple'
}) => {
  const {colorMode} = useColorMode();
  const isDark = colorMode === 'dark';

  // Define color classes based on the color prop
  const colorClasses = {
    purple: {
      light: 'module-card-purple-light',
      dark: 'module-card-purple-dark'
    },
    cyan: {
      light: 'module-card-cyan-light',
      dark: 'module-card-cyan-dark'
    },
    slate: {
      light: 'module-card-slate-light',
      dark: 'module-card-slate-dark'
    },
    indigo: {
      light: 'module-card-indigo-light',
      dark: 'module-card-indigo-dark'
    },
    teal: {
      light: 'module-card-teal-light',
      dark: 'module-card-teal-dark'
    }
  };

  const cardColor = colorClasses[color as keyof typeof colorClasses] || colorClasses.purple;
  const themeClass = isDark ? cardColor.dark : cardColor.light;

  // Get appropriate icon component
  const getIcon = () => {
    if (title.toLowerCase().includes('introduction')) return <Icons.introduction />;
    if (title.toLowerCase().includes('ros2')) return <Icons.robot />;
    if (title.toLowerCase().includes('digital') || title.toLowerCase().includes('simulation')) return <Icons.digitalTwin />;
    if (title.toLowerCase().includes('isaac') || title.toLowerCase().includes('perception')) return <Icons.perception />;
    if (title.toLowerCase().includes('vla') || title.toLowerCase().includes('intelligence')) return <Icons.intelligence />;
    return <Icons.default />;
  };

  return (
    <Link
      to={link}
      className={clsx('card', styles.moduleCard, styles[themeClass])}
      style={{ textDecoration: 'none' }}
    >
      <div className={styles.cardHeader}>
        <span className={styles.cardIcon}>{getIcon()}</span>
        <h3 className={styles.cardTitle}>{title}</h3>
      </div>
      {description && (
        <p className={styles.cardDescription}>{description}</p>
      )}
      <div className={styles.cardFooter}>
        <span className={styles.learnMoreText}>Start Learning →</span>
      </div>
    </Link>
  );
};

export default ModuleCard;