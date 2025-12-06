import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  Svg: React.ComponentType<React.ComponentProps<'svg'>>;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'The Robotic Nervous System (ROS 2)',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        Master ROS 2 for robot control: Nodes, Topics, Services, and bridging Python agents to ROS controllers using rclpy. Understand URDF for humanoid robots.
      </>
    ),
  },
  {
    title: 'The Digital Twin (Gazebo & Unity)',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        Simulate physics, gravity, and collisions in Gazebo. High-fidelity rendering and human-robot interaction in Unity. Simulate sensors like LiDAR, Depth Cameras, and IMUs.
      </>
    ),
  },
  {
    title: 'The AI-Robot Brain (NVIDIA Isaac™)',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        Advanced perception and training with NVIDIA Isaac Sim for photorealistic simulation and synthetic data. Isaac ROS for hardware-accelerated VSLAM and navigation. Nav2 for path planning.
      </>
    ),
  },
  {
    title: 'Vision-Language-Action (VLA)',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        Converge LLMs and Robotics: Voice-to-Action with OpenAI Whisper, Cognitive Planning with LLMs to translate natural language into ROS 2 actions.
      </>
    ),
  },
  {
    title: 'Capstone: The Autonomous Humanoid',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        Build a simulated humanoid robot that receives voice commands, plans paths, navigates obstacles, identifies objects with computer vision, and manipulates them.
      </>
    ),
  },
];

function Feature({title, Svg, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
