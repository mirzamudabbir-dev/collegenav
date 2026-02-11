# 🎓 Ground Floor Campus Navigation System

A beginner-friendly web application that helps students navigate the ground floor of a college building using graph-based pathfinding algorithms.

## 📋 Table of Contents
- [Overview](#overview)
- [How to Run](#how-to-run)
- [How It Works](#how-it-works)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [For Hackathon Presentations](#for-hackathon-presentations)
- [Customization Guide](#customization-guide)
- [Limitations](#limitations)

## 🎯 Overview

This is a simple, deterministic navigation system designed for college students who need to find their way around the ground floor of a campus building. Instead of using complex GPS or sensors, it uses a predefined map stored as a **graph data structure** to calculate the shortest path and provide step-by-step walking directions.

**Perfect for:**
- First-year students learning their way around campus
- Visitors and new staff members
- Hackathon demos and beginner programming projects

## 🚀 How to Run

### Simple Method (No Installation Required!)

1. **Download or clone this project**
2. **Open `index.html` in any web browser**
   - Just double-click the `index.html` file
   - Or right-click → Open With → Your favorite browser

That's it! The app runs entirely in your browser. No servers, no installation, no configuration needed.

### Using a Local Server (Optional - Better for Testing)

If you want to test with a local server:

```bash
# Using Python 3
python3 -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js
npx http-server
```

Then visit `http://localhost:8000` in your browser.

## 🧠 How It Works

### The Big Picture

The navigation system treats the building like a **graph** from mathematics:

- **Nodes** = Locations (entrance, classrooms, labs, junctions)
- **Edges** = Walkable paths (corridors connecting locations)
- **Weights** = Distances in meters

When you select a destination, the system:
1. Finds the shortest path using **Dijkstra's Algorithm**
2. Converts the path into human-readable directions
3. Draws the route on the visual map

### Dijkstra's Algorithm (Simplified Explanation)

Dijkstra's algorithm is like exploring a maze systematically:

1. **Start at the entrance** (distance = 0)
2. **Look at all neighboring rooms** you can reach directly
3. **Calculate the total distance** to reach each neighbor
4. **Pick the closest unvisited room** and repeat
5. **Continue until you reach the destination**

This guarantees you'll find the **shortest possible path**!

### Example Flow

```
Student selects: "I want to go to Classroom G-104"
↓
System calculates: entrance → junction1 → junction2 → G-104
↓
Generates directions:
  1. Start at Main Entrance
  2. Walk straight for 10 meters
  3. Walk straight for 15 meters
  4. Turn right for 12 meters
  5. Arrive at Classroom G-104
↓
Draws the path on the map visually
```

## ✨ Features

- ✅ **Visual Campus Map** - See the entire ground floor layout
- ✅ **Destination Selection** - Pick from classrooms, labs, washrooms
- ✅ **Shortest Path Calculation** - Guaranteed shortest route using Dijkstra's algorithm
- ✅ **Step-by-Step Directions** - Clear, human-readable instructions
- ✅ **Visual Path Highlighting** - See your route drawn on the map
- ✅ **Distance Estimation** - Know how far you need to walk
- ✅ **Works Offline** - No internet needed after initial load
- ✅ **No Installation** - Just open in a browser!

## 🛠️ Technology Stack

- **HTML5** - Structure and layout
- **CSS3** - Styling and visual design
- **Vanilla JavaScript** - All logic (no frameworks!)
- **HTML5 Canvas** - Path visualization
- **JSON** - Data storage for the campus graph

**Why no frameworks?**
- Easier for beginners to understand
- No build tools or dependencies
- Runs anywhere, instantly
- Perfect for learning fundamental concepts

## 🎤 For Hackathon Presentations

### Key Talking Points

1. **The Problem**
   - "New students often get lost in large campus buildings"
   - "Existing navigation apps don't work well indoors"

2. **Our Solution**
   - "Simple web app using graph algorithms"
   - "Works offline with no GPS or sensors needed"
   - "Provides clear step-by-step directions"

3. **The Technology**
   - "Built with pure HTML, CSS, and JavaScript - beginner-friendly!"
   - "Uses Dijkstra's algorithm to find the shortest path"
   - "Campus map stored as a graph (nodes and edges)"

4. **Demo Flow**
   - Show the campus map
   - Select a destination (e.g., "Computer Lab 1")
   - Click "Get Directions"
   - Walk through the visual path and written directions

5. **Future Enhancements** (if asked)
   - "Could add multiple floors"
   - "Could use QR codes for 'current location' detection"
   - "Could add accessibility features (wheelchair routes)"

### 30-Second Pitch

*"We built a simple campus navigation app that helps students find their way around the ground floor. Instead of using GPS (which doesn't work well indoors), we model the building as a mathematical graph and use Dijkstra's algorithm to find the shortest path. The app shows a visual map and provides clear step-by-step directions. It's beginner-friendly, works offline, and requires zero installation - just open it in a browser!"*

## 🔧 Customization Guide

### Adding a New Room

1. **Open `graph-data.json`**
2. **Add a new node** to the `nodes` array:
   ```json
   {
     "id": "g107",
     "name": "Classroom G-107",
     "x": 300,
     "y": 200,
     "type": "classroom"
   }
   ```

3. **Add edges** to connect it to existing nodes:
   ```json
   {
     "from": "j2",
     "to": "g107",
     "distance": 10,
     "direction": "west"
   }
   ```

4. **Update the coordinates** (`x`, `y`) based on where it appears on your map

### Using Your Own Map Image

If you have a hand-drawn or scanned floor plan:

1. **Save it as `assets/campus-map.png`**
2. **Open `script.js`** and find the `drawCampusMap()` function
3. **Replace the canvas drawing code** with image loading:
   ```javascript
   const mapImage = new Image();
   mapImage.src = 'assets/campus-map.png';
   mapImage.onload = () => {
       ctx.drawImage(mapImage, 0, 0, canvas.width, canvas.height);
       // Then draw nodes and paths on top
   };
   ```

4. **Update node coordinates** in `graph-data.json` to match your map

### Changing Colors and Styles

- **Colors**: Edit `styles.css` - search for color codes like `#667eea`
- **Font**: Change `font-family` in `styles.css`
- **Button text**: Edit `index.html`

## ⚠️ Limitations

Please understand the scope of this project:

- ✅ **Ground floor only** - Does not navigate to other floors
- ✅ **Predefined map** - Changes to the building require manual updates
- ✅ **No live tracking** - Doesn't know where you currently are
- ✅ **No GPS/Bluetooth** - Intentionally simple for accuracy
- ✅ **Static distances** - Estimates may not be perfectly accurate

This is by design! The system is meant to be:
- Simple to understand
- Easy to maintain
- Reliable and reproducible
- Perfect for teaching graph algorithms

## 📁 Project Structure

```
collegenav/
├── index.html          # Main application page
├── styles.css          # All styling
├── script.js           # Navigation logic (Dijkstra's algorithm, UI)
├── graph-data.json     # Campus map data (nodes and edges)
├── assets/             # Images and resources
└── README.md          # This file
```

## 📚 Learning Resources

Want to understand the code better?

- **Graphs**: [Introduction to Graphs (Khan Academy)](https://www.khanacademy.org/computing/computer-science/algorithms/graph-representation/a/representing-graphs)
- **Dijkstra's Algorithm**: [Visualized Explanation](https://www.youtube.com/watch?v=pVfj6mxhdMw)
- **HTML5 Canvas**: [MDN Canvas Tutorial](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial)

## 🤝 Contributing

This is a beginner-friendly project! Feel free to:
- Add more rooms to the graph
- Improve the UI design
- Add new features (search, favorites, etc.)
- Create better documentation

## 📝 License

Free to use for educational purposes. Perfect for student projects and hackathons!

## 💡 Tips for Success

1. **Test thoroughly** - Try navigating to every location
2. **Keep it simple** - Don't overcomplicate the UI
3. **Explain clearly** - Use the graph analogy when presenting
4. **Be proud** - You built a real navigation system using actual computer science!

---

**Built with ❤️ for beginner students and campus navigation**

Questions? The code is heavily commented - read through `script.js` to understand how everything works!
