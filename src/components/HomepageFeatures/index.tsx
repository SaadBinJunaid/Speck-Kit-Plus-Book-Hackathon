import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';
import ModuleCard from '../ModuleCard';

type ModuleItem = {
  title: string;
  description: string;
  link: string;
  color: string;
};

const ModuleList: ModuleItem[] = [
  {
    title: 'Introduction',
    description: 'Getting started with Physical AI & Humanoid Robotics',
    link: '/docs/01-introduction/intro',
    color: 'purple',
  },
  {
    title: 'Module 1 - ROS2',
    description: 'Learn the fundamentals of Robot Operating System 2',
    link: '/docs/02-module-1-ros2/ros2-basics',
    color: 'teal',
  },
  {
    title: 'Module 2 - Digital Twin',
    description: 'Explore creating and managing digital replicas of physical robotic systems',
    link: '/docs/03-module-2-digital-twin/simulation',
    color: 'slate',
  },
  {
    title: 'Module 3 - NVIDIA Isaac',
    description: 'Master NVIDIA Isaac for developing AI-powered robotic applications',
    link: '/docs/04-module-3-nvidia-isaac/perception',
    color: 'indigo',
  },
  {
    title: 'Module 4 - VLA Intelligence',
    description: 'Discover Vision-Language-Action models for intelligent robotic systems',
    link: '/docs/05-module-4-vla/vla-intelligence',
    color: 'purple',
  },
];

function ModuleFeature({title, description, link, color}: ModuleItem) {
  return (
    <div className={clsx('col col--3')}>
      <ModuleCard
        title={title}
        description={description}
        link={link}
        color={color}
      />
    </div>
  );
}

export default function HomepageFeatures(): JSX.Element {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row" style={{gap: '1rem', justifyContent: 'center'}}>
          {ModuleList.map((props, idx) => (
            <ModuleFeature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}