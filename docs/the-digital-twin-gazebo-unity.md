# The Digital Twin (Gazebo & Unity)

## Overview
Before deploying robots in the real world, we must perfect their behaviors in virtual environments. This chapter explores the concept of the "Digital Twin"—a virtual replica of physical systems—and introduces two powerful simulation tools: Gazebo for physics-based simulation and Unity for high-fidelity rendering and human-robot interaction. By mastering these tools, you'll create safe, iterative testing environments for your humanoid robots.

## Focus: Physics Simulation and Environment Building
Digital twins enable comprehensive testing without real-world risks. Gazebo provides accurate physics simulation, while Unity offers immersive visuals and interaction capabilities.

### Key Concepts
- **Digital Twin**: A virtual model that mirrors physical objects and processes.
- **Physics Simulation**: Modeling real-world forces like gravity, friction, and collisions.
- **Sensor Simulation**: Emulating cameras, LiDAR, and IMUs in virtual environments.
- **High-Fidelity Rendering**: Creating realistic visuals for human-robot interaction studies.

## Simulating Physics, Gravity, and Collisions in Gazebo
Gazebo is the go-to simulator for robotics, offering realistic physics engines.

### Installing Gazebo
```bash
# On Ubuntu
sudo apt update
sudo apt install gazebo11
# Launch Gazebo
gazebo
```

### Creating a Basic World
```xml
<?xml version="1.0"?>
<sdf version="1.6">
  <world name="default">
    <physics name="default_physics" default="true" type="ode">
      <gravity>0 0 -9.81</gravity>
      <ode>
        <solver>
          <type>quick</type>
          <iters>10</iters>
          <sor>1.3</sor>
        </solver>
        <constraints>
          <cfm>0.0</cfm>
          <erp>0.2</erp>
          <contact_max_correcting_vel>100.0</contact_max_correcting_vel>
          <contact_surface_layer>0.001</contact_surface_layer>
        </constraints>
      </ode>
    </physics>

    <model name="ground_plane">
      <static>true</static>
      <link name="link">
        <collision name="collision">
          <geometry>
            <plane>
              <normal>0 0 1</normal>
              <size>100 100</size>
            </plane>
          </geometry>
        </collision>
        <visual name="visual">
          <geometry>
            <plane>
              <normal>0 0 1</normal>
              <size>100 100</size>
            </plane>
          </geometry>
        </visual>
      </link>
    </model>

    <model name="simple_box">
      <pose>0 0 1 0 0 0</pose>
      <link name="link">
        <collision name="collision">
          <geometry>
            <box>
              <size>1 1 1</size>
            </box>
          </geometry>
        </collision>
        <visual name="visual">
          <geometry>
            <box>
              <size>1 1 1</size>
            </box>
          </geometry>
          <material>
            <script>
              <uri>file://media/materials/scripts/gazebo.material</uri>
              <name>Gazebo/Red</name>
            </script>
          </material>
        </visual>
      </link>
    </model>
  </world>
</sdf>
```

### Loading and Running Simulations
```bash
# Save the above as my_world.world
gazebo my_world.world
```

## High-Fidelity Rendering and Human-Robot Interaction in Unity
Unity complements Gazebo with stunning visuals and interaction capabilities.

### Setting Up Unity for Robotics
1. Download and install Unity Hub.
2. Create a new 3D project.
3. Install Unity Robotics packages via Package Manager.

### Basic Scene Setup
```csharp
using UnityEngine;
using Unity.Robotics.ROSTCPConnector;

public class RobotController : MonoBehaviour
{
    ROSConnection ros;
    string topicName = "cmd_vel";

    void Start()
    {
        ros = ROSConnection.GetOrCreateInstance();
        ros.Subscribe<TwistMsg>(topicName, MoveRobot);
    }

    void MoveRobot(TwistMsg twist)
    {
        // Apply movement to robot
        transform.Translate(new Vector3(
            (float)twist.linear.x,
            0,
            (float)twist.linear.z
        ));
        transform.Rotate(new Vector3(
            0,
            (float)twist.angular.z,
            0
        ));
    }
}
```

## Simulating Sensors: LiDAR, Depth Cameras, and IMUs
Accurate sensor simulation is crucial for realistic testing.

### LiDAR Simulation in Gazebo
```xml
<sensor name="lidar" type="ray">
  <pose>0 0 0.1 0 0 0</pose>
  <ray>
    <scan>
      <horizontal>
        <samples>360</samples>
        <resolution>1</resolution>
        <min_angle>-3.14159</min_angle>
        <max_angle>3.14159</max_angle>
      </horizontal>
      <vertical>
        <samples>1</samples>
        <resolution>1</resolution>
        <min_angle>0</min_angle>
        <max_angle>0</max_angle>
      </vertical>
    </scan>
    <range>
      <min>0.08</min>
      <max>10</max>
      <resolution>0.01</resolution>
    </range>
  </ray>
  <plugin name="gazebo_ros_ray_sensor" filename="libgazebo_ros_ray_sensor.so">
    <ros>
      <namespace>/</namespace>
      <remapping>~/out:=scan</remapping>
    </ros>
    <output_type>sensor_msgs/LaserScan</output_type>
  </plugin>
</sensor>
```

### Camera Simulation
```xml
<sensor name="camera" type="camera">
  <pose>0 0 0.1 0 0 0</pose>
  <camera>
    <horizontal_fov>1.047</horizontal_fov>
    <image>
      <width>640</width>
      <height>480</height>
    </image>
    <clip>
      <near>0.1</near>
      <far>100</far>
    </clip>
  </camera>
  <plugin name="gazebo_ros_camera" filename="libgazebo_ros_camera.so">
    <ros>
      <namespace>/</namespace>
      <remapping>~/image_raw:=camera/image_raw</remapping>
    </ros>
  </plugin>
</sensor>
```

### IMU Simulation
```xml
<sensor name="imu" type="imu">
  <pose>0 0 0 0 0 0</pose>
  <imu>
    <angular_velocity>
      <x>
        <noise type="gaussian">
          <mean>0.0</mean>
          <stddev>2e-4</stddev>
        </noise>
      </x>
      <y>
        <noise type="gaussian">
          <mean>0.0</mean>
          <stddev>2e-4</stddev>
        </noise>
      </y>
      <z>
        <noise type="gaussian">
          <mean>0.0</mean>
          <stddev>2e-4</stddev>
        </noise>
      </z>
    </angular_velocity>
  </imu>
  <plugin name="gazebo_ros_imu_sensor" filename="libgazebo_ros_imu_sensor.so">
    <ros>
      <namespace>/</namespace>
      <remapping>~/out:=imu</remapping>
    </ros>
  </plugin>
</sensor>
```

## Practical Exercises
1. **Gazebo World Creation**: Build a simple environment with obstacles and test physics.
2. **Unity Scene Setup**: Create a robot model and implement basic movement controls.
3. **Sensor Integration**: Add simulated sensors to your robot and visualize the data.
4. **Human-Robot Interaction**: Design a Unity scene for studying human-robot collaboration.

## Conclusion
Digital twins powered by Gazebo and Unity provide the perfect testing ground for Physical AI. By simulating realistic environments, you'll accelerate development and ensure safe real-world deployment. In the next chapter, we'll explore NVIDIA Isaac for advanced AI-driven robotics.

For further reading, check Gazebo tutorials and Unity Robotics documentation.
