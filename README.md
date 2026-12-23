<div align="center">

<img width="100%" alt="2D Drawing Tool" src="https://capsule-render.vercel.app/api?type=waving&color=0:0D1117,100:0891B2&height=170&section=header&text=2D%20Drawing%20Tool&fontSize=32&fontColor=FFFFFF&fontAlignY=40"/>

# 2D Drawing Tool

**Interactive browser-based geometry editor**

![React](https://img.shields.io/badge/React-0E7490?style=flat-square) ![JavaScript](https://img.shields.io/badge/JavaScript-0E7490?style=flat-square) ![Canvas](https://img.shields.io/badge/Canvas-0E7490?style=flat-square) ![Vite](https://img.shields.io/badge/Vite-0E7490?style=flat-square)

[Developer profile](https://github.com/garvmakhija) · [Source code](https://github.com/garvmakhija/2d-drawing-tool)

</div>

## At a glance

Interactive browser-based geometry editor. Built with React, JavaScript, Canvas, Vite.

## System workflow

```text
Pointer input
    ↓
geometry and hit testing
    ↓
application state
    ↓
canvas rendering
    ↓
PNG / JSON export
```

## Project documentation

A simple browser-based 2D drawing application built using React and HTML Canvas API.

The application allows the user to draw basic shapes such as lines, rectangles and circles. The user can also select, move and delete shapes, view their dimensions, undo/redo changes and export the drawing as JSON or PNG.

## What This Project Does

The main idea of the project is to create a lightweight drawing tool where the user can interact directly with a canvas.
The application supports three drawing tools:
- Line
- Rectangle
- Circle
After creating a shape, the user can select it, move it, delete it and view its dimensions.

The application also provides Undo, Redo, Clear and Export options.


## Main Features

### Drawing

- Draw lines by dragging the mouse.
- Draw rectangles by dragging the mouse.
- Draw circles by selecting a center and dragging to set the radius.
- Shows a preview while drawing.
- Shows dimensions while drawing.

### Selection

- Select shapes using the Select tool.
- Click inside rectangles and circles to select them.
- Shapes can also be selected near their boundary.
- Selected shapes are visually highlighted.

### Moving

- Selected shapes can be dragged to a new position.
- The dimensions remain the same when the shape is moved.
- The dimension display moves with the shape.

### Editing

- Delete selected shapes using Delete or Backspace.
- Escape returns the application to Select mode.
- Clear removes all shapes from the canvas.

### History

- Undo the previous change.
- Redo an undone change.
- Clear can also be reversed using Undo.

### Export

- Export the complete drawing as JSON.
- Export the visible drawing as PNG.

---

# Tech Stack

- React
- JavaScript
- HTML Canvas API
- CSS
- Vite

React is mainly used for managing application state and the user interface.

HTML Canvas is used for drawing and rendering the shapes.

---

# How to Run

## Requirements

Install:

- Node.js
- npm

Check the installation:

```bash
node -v
npm -v
```

```bash
git clone https://github.com/garvmakhija/2d-drawing-tool.git
cd 2d-drawing-tool
npm install
npm run dev
```

---

<div align="center">

**Garv Makhija** · [Explore more projects](https://github.com/garvmakhija)

</div>
