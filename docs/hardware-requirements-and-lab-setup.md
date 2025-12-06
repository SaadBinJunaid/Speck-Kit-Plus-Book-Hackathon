# Hardware Requirements and Lab Setup

## Overview
This chapter outlines the hardware and software requirements for successfully completing the Physical AI & Humanoid Robotics course. Given the computationally intensive nature of robotics simulation, perception, and AI workloads, we'll cover workstation specifications, edge computing options, and lab architectures. We'll also discuss cost-effective alternatives and setup procedures.

## Computational Demands
The course involves three heavy computational loads that must run simultaneously:
- **Physics Simulation**: Rigid body dynamics in Gazebo/Isaac Sim
- **Visual Perception**: SLAM, computer vision, and depth processing
- **Generative AI**: LLM inference for VLA and cognitive planning

These workloads require high-end GPUs with ample VRAM and CPUs capable of parallel processing.

## Workstation Requirements

### Minimum Specifications
- **GPU**: NVIDIA RTX 3070 (8GB VRAM) or equivalent
- **CPU**: Intel Core i5-12600K or AMD Ryzen 5 7600X
- **RAM**: 32GB DDR4/DDR5
- **Storage**: 512GB NVMe SSD + 1TB HDD
- **OS**: Ubuntu 22.04 LTS

### Recommended Specifications
- **GPU**: NVIDIA RTX 4070 Ti (12GB VRAM) or higher
- **CPU**: Intel Core i7-13700K or AMD Ryzen 9 7950X
- **RAM**: 64GB DDR5
- **Storage**: 1TB NVMe SSD + 2TB HDD
- **OS**: Ubuntu 22.04 LTS

### High-End Specifications (for advanced projects)
- **GPU**: NVIDIA RTX 4090 (24GB VRAM)
- **CPU**: Intel Core i9-14900K or AMD Ryzen 9 7950X3D
- **RAM**: 128GB DDR5
- **Storage**: 2TB NVMe SSD + 4TB HDD

## Software Setup

### NVIDIA Drivers and CUDA
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install NVIDIA drivers (version 525 or later)
sudo apt install nvidia-driver-525

# Install CUDA Toolkit
wget https://developer.download.nvidia.com/compute/cuda/12.2.0/local_installers/cuda_12.2.0_535.54.03_linux.run
sudo sh cuda_12.2.0_535.54.03_linux.run

# Add to PATH
echo 'export PATH=/usr/local/cuda/bin:$PATH' >> ~/.bashrc
echo 'export LD_LIBRARY_PATH=/usr/local/cuda/lib64:$LD_LIBRARY_PATH' >> ~/.bashrc
source ~/.bashrc
```

### ROS 2 Installation
```bash
# Add ROS 2 repository
sudo apt install software-properties-common
sudo add-apt-repository universe
sudo apt update && sudo apt install curl -y
sudo curl -sSL https://raw.githubusercontent.com/ros/rosdistro/master/ros.key -o /usr/share/keyrings/ros-archive-keyring.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/ros-archive-keyring.gpg] http://packages.ros.org/ros2/ubuntu $(source /etc/os-release && echo $UBUNTU_CODENAME) main" | sudo tee /etc/apt/sources.list.d/ros2.list > /dev/null

# Install ROS 2 Humble
sudo apt update
sudo apt install ros-humble-desktop

# Source ROS 2
echo 'source /opt/ros/humble/setup.bash' >> ~/.bashrc
source ~/.bashrc
```

### Gazebo Installation
```bash
# Install Gazebo
sudo apt install gazebo
sudo apt install ros-humble-gazebo-ros-pkgs
```

### NVIDIA Isaac Setup
```bash
# Download Isaac Sim from NVIDIA website
# Follow installation guide for Omniverse

# Install Isaac ROS
sudo apt install ros-humble-isaac-ros-*
```

## Edge Computing Kits

### NVIDIA Jetson Orin Nano
- **CPU**: 6-core Arm Cortex-A78AE
- **GPU**: 512-core NVIDIA Ampere
- **Memory**: 8GB LPDDR5
- **Storage**: 64GB eMMC
- **Power**: 7W-15W
- **Price**: ~$249

Ideal for deploying inference models on robots.

### NVIDIA Jetson Orin NX
- **CPU**: 8-core Arm Cortex-A78AE
- **GPU**: 1024-core NVIDIA Ampere
- **Memory**: 16GB LPDDR5
- **Storage**: 128GB eMMC
- **Power**: 10W-25W
- **Price**: ~$499

Better for complex perception tasks.

## Robot Hardware Options

### Budget-Friendly (Proxy Approach)
- **Unitree Go2 Edu**: ~$1,800-3,000
  - Quadruped robot with ROS 2 support
  - Durable and programmable
  - Transferable skills to humanoids

### Mid-Range Humanoid
- **Unitree G1**: ~$16,000
  - Full humanoid with dynamic walking
  - SDK for custom controllers
  - Suitable for sim-to-real projects

### High-End Research Platform
- **Unitree H1**: ~$90,000+
  - Professional-grade humanoid
  - Advanced sensors and actuators
  - For advanced research (not recommended for course)

## Lab Architecture Options

### On-Premise Lab (High CapEx)
```
Workstation (RTX 4080) ──┐
                         ├── Ethernet Switch
Edge Kit (Jetson Orin) ──┘
                         └── Robot (Unitree Go2/G1)
```

**Pros**: Full control, low latency
**Cons**: High upfront cost (~$5,000-20,000)

### Cloud-Native Lab (High OpEx)
- **AWS RoboMaker** or **Google Cloud Robotics**
- Rent GPU instances for simulation
- Deploy models to local edge devices

**Pros**: Scalable, no hardware maintenance
**Cons**: Latency issues, ongoing costs (~$200-500/month)

### Hybrid Approach
- Cloud for training, local for deployment
- Best balance of cost and performance

## Cost Breakdown

### Minimum Setup (~$3,000)
- RTX 3070 GPU: $500
- CPU/Motherboard/RAM: $800
- Storage: $200
- Jetson Orin Nano: $250
- Unitree Go2: $1,800
- Miscellaneous: $450

### Recommended Setup (~$5,000)
- RTX 4070 Ti GPU: $800
- High-end CPU/Motherboard/RAM: $1,200
- Storage: $300
- Jetson Orin NX: $500
- Unitree G1: $16,000 (shared among students)
- Miscellaneous: $200

## Setup Verification

### Hardware Check
```bash
# Check GPU
nvidia-smi

# Check CUDA
nvcc --version

# Check ROS 2
ros2 --version
```

### Software Test
```bash
# Launch Gazebo
gazebo

# Test ROS 2
ros2 run demo_nodes_cpp talker
```

### Performance Benchmark
```bash
# Run Isaac Sim benchmark
# Check frame rates and simulation stability
```

## Troubleshooting Common Issues

### GPU Driver Problems
```bash
# Remove old drivers
sudo apt purge nvidia-*
sudo apt autoremove

# Reinstall
sudo apt install nvidia-driver-525
```

### ROS 2 Environment Issues
```bash
# Ensure sourcing
source /opt/ros/humble/setup.bash

# Check environment
echo $ROS_DISTRO
```

### Isaac Sim Compatibility
- Ensure Ubuntu 22.04
- Use NVIDIA drivers 525+
- Check Vulkan support

## Conclusion
Setting up a Physical AI lab requires careful consideration of computational needs and budget constraints. By following these guidelines, you'll create an environment capable of handling the course's demanding workloads. Remember to start with minimum specs and upgrade as needed.

For the latest hardware recommendations, consult NVIDIA's robotics documentation and ROS 2 hardware compatibility lists.
