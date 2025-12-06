# The Robotic Nervous System (ROS 2)

## Overview
In the realm of Physical AI, robots require a sophisticated "nervous system" to coordinate complex behaviors, much like the human body. This chapter introduces ROS 2 (Robot Operating System 2), the de facto standard for robotic middleware. We'll explore how ROS 2 enables communication between software components, integrates with Python for AI development, and defines robot structures using URDF. By mastering ROS 2, you'll build the foundation for controlling humanoid robots in both simulation and reality.

## Focus: Middleware for Robot Control
ROS 2 serves as the communication layer between sensors, actuators, and AI algorithms. Its modular architecture allows for scalable, real-time robot control.

### Key Concepts
- **Nodes**: Executable processes that perform computation.
- **Topics**: Named buses for publishing and subscribing to messages.
- **Services**: Synchronous communication for request-response patterns.
- **Actions**: Asynchronous communication for long-running tasks.

## ROS 2 Nodes, Topics, and Services
Understanding the core communication primitives.

### Creating ROS 2 Nodes
```python
import rclpy
from rclpy.node import Node

class SimpleNode(Node):
    def __init__(self):
        super().__init__('simple_node')
        self.get_logger().info('Simple Node has been started')

def main(args=None):
    rclpy.init(args=args)
    node = SimpleNode()
    rclpy.spin(node)
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Publishing and Subscribing to Topics
```python
from std_msgs.msg import String

class PublisherNode(Node):
    def __init__(self):
        super().__init__('publisher_node')
        self.publisher_ = self.create_publisher(String, 'chatter', 10)
        timer_period = 0.5  # seconds
        self.timer = self.create_timer(timer_period, self.timer_callback)

    def timer_callback(self):
        msg = String()
        msg.data = 'Hello World'
        self.publisher_.publish(msg)
        self.get_logger().info(f'Publishing: "{msg.data}"')

class SubscriberNode(Node):
    def __init__(self):
        super().__init__('subscriber_node')
        self.subscription = self.create_subscription(
            String,
            'chatter',
            self.listener_callback,
            10)
        self.subscription  # prevent unused variable warning

    def listener_callback(self, msg):
        self.get_logger().info(f'I heard: "{msg.data}"')
```

### Using Services
```python
from example_interfaces.srv import AddTwoInts

class ServiceNode(Node):
    def __init__(self):
        super().__init__('service_node')
        self.srv = self.create_service(AddTwoInts, 'add_two_ints', self.add_callback)

    def add_callback(self, request, response):
        response.sum = request.a + request.b
        self.get_logger().info(f'Incoming request: a={request.a}, b={request.b}')
        return response

class ClientNode(Node):
    def __init__(self):
        super().__init__('client_node')
        self.cli = self.create_client(AddTwoInts, 'add_two_ints')
        while not self.cli.wait_for_service(timeout_sec=1.0):
            self.get_logger().info('Service not available, waiting again...')
        self.req = AddTwoInts.Request()

    def send_request(self, a, b):
        self.req.a = a
        self.req.b = b
        self.future = self.cli.call_async(self.req)
        rclpy.spin_until_future_complete(self, self.future)
        return self.future.result()
```

## Bridging Python Agents to ROS Controllers
Integrating AI models with robotic control systems.

### Creating a ROS 2 Package
```bash
# Create a new package
ros2 pkg create --build-type ament_python my_robot_pkg
cd my_robot_pkg

# Package structure
my_robot_pkg/
├── my_robot_pkg/
│   ├── __init__.py
│   └── my_node.py
├── package.xml
├── setup.py
└── setup.cfg
```

### AI-Powered Control Node
```python
import rclpy
from rclpy.node import Node
from sensor_msgs.msg import JointState
from trajectory_msgs.msg import JointTrajectory, JointTrajectoryPoint
import numpy as np
# Assume you have an AI model for motion planning
from ai_motion_planner import MotionPlanner

class AIControllerNode(Node):
    def __init__(self):
        super().__init__('ai_controller')
        self.motion_planner = MotionPlanner()
        self.joint_sub = self.create_subscription(
            JointState,
            'joint_states',
            self.joint_callback,
            10)
        self.trajectory_pub = self.create_publisher(
            JointTrajectory,
            'joint_trajectory_controller/joint_trajectory',
            10)

    def joint_callback(self, msg):
        # Use AI to plan next motion
        current_joints = np.array(msg.position)
        target_pose = np.array([0.5, 0.0, 0.3])  # Example target
        planned_trajectory = self.motion_planner.plan(current_joints, target_pose)
        
        # Publish trajectory
        trajectory_msg = JointTrajectory()
        trajectory_msg.joint_names = ['joint1', 'joint2', 'joint3']
        point = JointTrajectoryPoint()
        point.positions = planned_trajectory.tolist()
        point.time_from_start.sec = 1
        trajectory_msg.points = [point]
        self.trajectory_pub.publish(trajectory_msg)
```

## Understanding URDF for Humanoids
Defining robot structures for simulation and control.

### Basic URDF Structure
```xml
<?xml version="1.0"?>
<robot name="humanoid">
  <link name="base_link">
    <visual>
      <origin xyz="0 0 0" rpy="0 0 0"/>
      <geometry>
        <box size="0.1 0.1 0.1"/>
      </geometry>
    </visual>
  </link>

  <link name="left_leg">
    <visual>
      <origin xyz="0 0 -0.5" rpy="0 0 0"/>
      <geometry>
        <cylinder radius="0.05" length="1.0"/>
      </geometry>
    </visual>
  </link>

  <joint name="left_hip" type="revolute">
    <parent link="base_link"/>
    <child link="left_leg"/>
    <origin xyz="0 -0.1 0" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
    <limit lower="-1.57" upper="1.57" effort="100" velocity="1.0"/>
  </joint>

  <!-- Add more links and joints for full humanoid -->
</robot>
```

### Loading URDF in ROS 2
```python
from urdf_parser_py.urdf import URDF
from rclpy.node import Node

class URDFLoaderNode(Node):
    def __init__(self):
        super().__init__('urdf_loader')
        # Load URDF file
        with open('humanoid.urdf', 'r') as f:
            self.robot = URDF.from_xml_string(f.read())
        
        self.get_logger().info(f'Loaded robot with {len(self.robot.links)} links and {len(self.robot.joints)} joints')
        
        # Extract kinematic chain
        self.print_kinematic_chain()

    def print_kinematic_chain(self):
        for joint in self.robot.joints:
            self.get_logger().info(f'Joint: {joint.name}, Type: {joint.type}')
```

## Practical Exercises
1. **Node Communication**: Create publisher and subscriber nodes for sensor data exchange.
2. **Service Implementation**: Build a service for robot pose calculation.
3. **URDF Modeling**: Design a simple humanoid URDF with basic joints.
4. **AI Integration**: Implement an AI-powered motion planner node.

## Conclusion
ROS 2 provides the nervous system that brings AI and robotics together. By mastering nodes, topics, services, and URDF, you'll create sophisticated robot behaviors. In the next chapter, we'll explore simulation environments to test these systems safely.

For further reading, consult the ROS 2 documentation and tutorials on robotic middleware.
