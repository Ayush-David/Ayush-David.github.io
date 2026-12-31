# Ayush R David

**Research Engineer | Robotics · Embodied AI · Intelligent Systems**  
**Live Portfolio:** [ayush-david.github.io](https://ayush-david.github.io/) · **LinkedIn:** [linkedin.com/in/ayush-david](https://www.linkedin.com/in/ayush-david/)

> *Building intelligent systems that connect perception, algorithms, software, and physical environments.*

![Ayush R David — Research & Systems Map](images/social/readme-architecture.svg)

---

## The Thread Through My Work

I am a B.Tech Computer Science and Engineering (Artificial Intelligence) undergraduate at Karunya Institute of Technology and Sciences (expected graduation: 2027) and a former Research Intern at **ARTPARK @ IISc, Bengaluru**.

My work did not start with a single fixed domain—it evolved by following hard constraints across different environments:

- **Scientific ML & Remote Sensing** taught me to respect physical laws and evaluation limits when high-resolution ground truth does not exist—from fusing multi-frame satellite imagery (**ISRO BAH 2025, 4th Nationally**) to baking Planck-law radiance constraints into thermal super-resolution (**IEEE ICECA 2026**, **SIH 2025 National Finalist**).
- **Real-Time Edge Vision & Distributed Systems** taught me what happens when models leave notebooks and hit live streams—deploying **NVIDIA DeepStream** and multi-camera occupancy analytics across 10+ live RTSP feeds on Jetson hardware, and engineering distributed **Kafka / FastAPI** pipelines paired with an on-premise **vLLM + RAG** operational copilot at **ARTPARK @ IISc**.
- **Autonomous Simulation & Embodied Perception** brought those threads into closed-loop physical space—bridging **CARLA + Autoware** in C++ for hardware-in-the-loop (HIL) validation, and integrating stereo depth (**ZED 2i**, **RealSense D415**), **2D LiDAR**, **ROS 2**, and **SO-ARM101** manipulation hardware on Jetson.

---

## What I Am Exploring Now: *"When Is a Future Physical?"*

Getting each sensor or model working on its own is only the beginning. The harder problem in embodied AI is getting perception, prediction, and physical reality to agree:

- How does a system verify that a predicted future state—object poses, occupancy, or contact geometry—is consistent with geometric and physical constraints?
- How should it quantify uncertainty under occlusion or sensor noise?
- When should it trust an internal prediction, and when should it fall back to direct sensing?

This is an active experimental direction on the workbench—not a claim of a completed world model.

---

## Why This Portfolio Is Built This Way

This site is intentionally **academic, light-first, and static** (plain HTML, CSS, and vanilla JavaScript—no frameworks, no build step, no flashy animations). It is designed to separate **published results**, **deployed engineering systems**, and **ongoing experiments** honestly, while remaining fast and accessible on everything from a 1920px monitor to a 320px phone.

### System Architecture Snapshots

| Embodied Perception Workbench | Real-Time Edge Vision | Autonomous Systems &amp; HIL |
| :---: | :---: | :---: |
| ![Embodied Perception](images/projects/embodied-ai.svg) | ![Edge Vision](images/projects/edge-vision.svg) | ![HIL Testbench](images/projects/hil-av.svg) |
| [Case Study →](https://ayush-david.github.io/projects/embodied-perception.html) | [Case Study →](https://ayush-david.github.io/projects/real-time-edge-vision.html) | [Case Study →](https://ayush-david.github.io/projects/autonomous-systems-hil.html) |

---

## Explore & Run Locally

- **Homepage:** [https://ayush-david.github.io/](https://ayush-david.github.io/)
- **Project Case Studies & Archive:** [https://ayush-david.github.io/projects/](https://ayush-david.github.io/projects/)
- **Engineering & Technical Practice:** [https://ayush-david.github.io/lab.html](https://ayush-david.github.io/lab.html)

Preview locally with Python:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```
