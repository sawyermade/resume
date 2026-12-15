---
title: Vision for robotic grasping (NSF M3X)
summary: The vision system for a robot arm learning to grasp objects with a human in the loop, part of the NSF-funded M3X project at USF's CARRT lab.
period: 2019–2022
role: Graduate research assistant; built the computer vision and grasping pipeline
stack: [Detectron2, Mask R-CNN, PyTorch, GG-CNN, ROS, Franka Emika Panda, Intel RealSense, Python]
flowTitle: From camera to grasp
flow:
  - label: Wrist RealSense camera
    note: RGB and depth
  - label: Mask R-CNN
    note: Detectron2, served over HTTP
  - label: Object masks
    note: What to pick up, and where
  - label: GG-CNN grasp planning
    note: Multi-view next-best-view
  - label: Franka Panda arm
    note: Executes the grasp in ROS
links:
  - label: detectron2_pkgs on GitHub
    url: https://github.com/sawyermade/detectron2_pkgs
---

## The project

M3X was an NSF-funded project on human-in-the-loop learning and robotics. The goal was a robot that learns
manipulation tasks from people. My part was the **vision**: getting the robot to see what's in front of it
well enough to pick it up.

## The setup

A **Franka Emika Panda** arm with an **Intel RealSense** depth camera mounted on its wrist, controlled
through **ROS**.

## What I built

- **Segmentation with Detectron2.** I trained **Mask R-CNN** models with Facebook's Detectron2 on COCO 2017,
  including Colab notebooks for training and for custom COCO-format datasets, and an evaluation script.
- **An inference server.** The segmentation model runs behind an **HTTP server** with clients for webcams,
  the RealSense camera, and remote access, plus a **ROS package**, so the robot and other lab machines could
  all use the same model.
- **Masks for grasping data.** I used the model to segment objects in the **Cornell grasp dataset**,
  producing object masks for the grasping work.
- **Grasp planning.** On the robot, I ran **GG-CNN** with multi-view picking: the arm moves the wrist camera
  to better viewpoints before committing to a grasp, which helps in cluttered scenes.

I also gave a Detectron2 and Mask R-CNN tutorial at USF's AI+X seminar series, covering how the models work
and how to train them on your own data.
