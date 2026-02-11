/* ================================================================
   GROUND FLOOR CAMPUS NAVIGATION SYSTEM
   A beginner-friendly navigation app using graph algorithms
   ================================================================ */

// ============================================
// GLOBAL VARIABLES
// ============================================

let graphData = null;           // Will store the campus map data (nodes and edges)
let canvas = null;               // HTML5 Canvas element for drawing paths
let ctx = null;                  // Canvas 2D drawing context

// ============================================
// INITIALIZATION - Runs when page loads
// ============================================

// This function runs automatically when the page finishes loading
window.addEventListener('DOMContentLoaded', async function () {
    console.log('🎓 Campus Navigation System Loading...');

    // Load the campus map data from JSON file
    await loadGraphData();

    // Set up the canvas for drawing paths
    initializeCanvas();

    // Populate the dropdown menus with locations
    populateLocationDropdowns();

    // Set up the "Get Directions" button click handler
    document.getElementById('getDirectionsBtn').addEventListener('click', handleGetDirections);

    console.log('✅ System ready!');
});

// ============================================
// DATA LOADING
// ============================================

/**
 * Loads the campus map graph data from the JSON file
 * The graph contains nodes (rooms, junctions) and edges (corridors)
 */
async function loadGraphData() {
    try {
        const response = await fetch('graph-data.json');
        graphData = await response.json();
        console.log('✅ Graph data loaded:', graphData);
    } catch (error) {
        console.error('❌ Error loading graph data:', error);
        alert('Error loading campus map data. Please refresh the page.');
    }
}

// ============================================
// CANVAS SETUP (for drawing the path)
// ============================================

/**
 * Sets up the HTML5 Canvas where we'll draw the campus map and navigation path
 */
function initializeCanvas() {
    canvas = document.getElementById('mapCanvas');
    ctx = canvas.getContext('2d');

    // Set canvas size
    canvas.width = 800;
    canvas.height = 600;

    // Draw the initial campus map
    drawCampusMap();
}

/**
 * Draws the campus map on the canvas
 * Shows all rooms, corridors, and labels
 */
function drawCampusMap() {
    // Clear the canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background
    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw all edges (corridors) first
    ctx.strokeStyle = '#ccc';
    ctx.lineWidth = 3;
    graphData.edges.forEach(edge => {
        const fromNode = graphData.nodes.find(n => n.id === edge.from);
        const fromTo = graphData.nodes.find(n => n.id === edge.to);

        if (fromNode && fromTo) {
            ctx.beginPath();
            ctx.moveTo(fromNode.x, fromNode.y);
            ctx.lineTo(fromTo.x, fromTo.y);
            ctx.stroke();
        }
    });

    // Draw all nodes (rooms and junctions)
    graphData.nodes.forEach(node => {
        // Choose color based on node type
        let nodeColor = '#667eea'; // Default: purple
        let nodeSize = 8;

        if (node.type === 'entrance') {
            nodeColor = '#28a745'; // Green for entrance
            nodeSize = 12;
        } else if (node.type === 'classroom') {
            nodeColor = '#007bff'; // Blue for classrooms
            nodeSize = 10;
        } else if (node.type === 'lab') {
            nodeColor = '#fd7e14'; // Orange for labs
            nodeSize = 10;
        } else if (node.type === 'washroom') {
            nodeColor = '#17a2b8'; // Cyan for washrooms
            nodeSize = 8;
        } else if (node.type === 'hall') {
            nodeColor = '#6f42c1'; // Purple for halls
            nodeSize = 11;
        } else if (node.type === 'department') {
            nodeColor = '#e83e8c'; // Pink for departments
            nodeSize = 10;
        } else if (node.type === 'hostel') {
            nodeColor = '#20c997'; // Teal for hostels
            nodeSize = 10;
        } else if (node.type === 'outdoor') {
            nodeColor = '#a8e6cf'; // Light green for outdoor/courtyard
            nodeSize = 14;
        } else if (node.type === 'office') {
            nodeColor = '#ffc107'; // Yellow for offices
            nodeSize = 9;
        } else if (node.type === 'staff') {
            nodeColor = '#dc3545'; // Red for staff rooms
            nodeSize = 9;
        } else if (node.type === 'junction') {
            nodeColor = '#999'; // Gray for junctions
            nodeSize = 6;
        }

        // Draw the node as a circle
        ctx.fillStyle = nodeColor;
        ctx.beginPath();
        ctx.arc(node.x, node.y, nodeSize, 0, Math.PI * 2);
        ctx.fill();

        // Draw the node label (except for junctions to avoid clutter)
        if (node.type !== 'junction') {
            ctx.fillStyle = '#333';
            ctx.font = '12px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(node.name, node.x, node.y - 15);
        }
    });
}

// ============================================
// UI POPULATION
// ============================================

/**
 * Fills the dropdown menus with available locations
 * Students can select their destination from this list
 */
function populateLocationDropdowns() {
    const destinationSelect = document.getElementById('destination');

    // Get all nodes that are NOT junctions (students want to go to actual rooms)
    const destinations = graphData.nodes.filter(node =>
        node.type !== 'junction' && node.type !== 'entrance'
    );

    // Sort destinations alphabetically for easy finding
    destinations.sort((a, b) => a.name.localeCompare(b.name));

    // Add each destination to the dropdown
    destinations.forEach(node => {
        const option = document.createElement('option');
        option.value = node.id;
        option.textContent = node.name;
        destinationSelect.appendChild(option);
    });
}

// ============================================
// NAVIGATION - Main Logic
// ============================================

/**
 * Handles when user clicks "Get Directions" button
 * This is the main function that orchestrates the navigation
 */
function handleGetDirections() {
    const startId = document.getElementById('startLocation').value;
    const destId = document.getElementById('destination').value;

    // Validation: make sure user selected a destination
    if (!destId) {
        alert('Please select a destination!');
        return;
    }

    // Check if start and destination are the same
    if (startId === destId) {
        alert('You are already at your destination! 😊');
        return;
    }

    console.log(`🧭 Finding path from ${startId} to ${destId}`);

    // Step 1: Find the shortest path using Dijkstra's algorithm
    const path = findShortestPath(startId, destId);

    if (!path || path.length === 0) {
        alert('Sorry, no path found to that destination.');
        return;
    }

    // Step 2: Generate human-readable directions
    const directions = generateDirections(path);

    // Step 3: Display the directions to the user
    displayDirections(directions, path);

    // Step 4: Draw the path on the map
    drawPath(path);
}

// ============================================
// DIJKSTRA'S ALGORITHM - Shortest Path Finding
// ============================================

/**
 * Finds the shortest path between two nodes using Dijkstra's algorithm
 * This is a classic graph algorithm that guarantees the shortest path
 * 
 * @param {string} startId - Starting node ID
 * @param {string} endId - Destination node ID
 * @returns {Array} - Array of node IDs representing the path
 */
function findShortestPath(startId, endId) {
    // distances: keeps track of the shortest known distance to each node
    const distances = {};
    // previous: keeps track of the previous node in the shortest path
    const previous = {};
    // unvisited: set of nodes we haven't fully explored yet
    const unvisited = new Set();

    // Initialize: set all distances to infinity except the start node
    graphData.nodes.forEach(node => {
        distances[node.id] = node.id === startId ? 0 : Infinity;
        previous[node.id] = null;
        unvisited.add(node.id);
    });

    // Main algorithm loop: continue until we've visited all nodes
    while (unvisited.size > 0) {
        // Find the unvisited node with the smallest distance
        let currentNode = null;
        let minDistance = Infinity;

        for (let nodeId of unvisited) {
            if (distances[nodeId] < minDistance) {
                minDistance = distances[nodeId];
                currentNode = nodeId;
            }
        }

        // If no reachable nodes left, we're done
        if (currentNode === null || distances[currentNode] === Infinity) {
            break;
        }

        // If we reached the destination, we can stop early
        if (currentNode === endId) {
            break;
        }

        // Mark this node as visited
        unvisited.delete(currentNode);

        // Check all neighbors of the current node
        const neighbors = getNeighbors(currentNode);

        neighbors.forEach(neighbor => {
            // Calculate the distance to this neighbor through the current node
            const newDistance = distances[currentNode] + neighbor.distance;

            // If this path is shorter than the previously known path, update it
            if (newDistance < distances[neighbor.id]) {
                distances[neighbor.id] = newDistance;
                previous[neighbor.id] = currentNode;
            }
        });
    }

    // Reconstruct the path by working backwards from the destination
    const path = [];
    let current = endId;

    while (current !== null) {
        path.unshift(current); // Add to the beginning of the array
        current = previous[current];
    }

    // If the path doesn't start with our start node, no path exists
    if (path[0] !== startId) {
        return null;
    }

    console.log('✅ Path found:', path);
    return path;
}

/**
 * Gets all neighboring nodes of a given node
 * Helper function for Dijkstra's algorithm
 * 
 * @param {string} nodeId - The node to find neighbors for
 * @returns {Array} - Array of neighbor objects with {id, distance}
 */
function getNeighbors(nodeId) {
    const neighbors = [];

    // Check all edges to find connections to this node
    graphData.edges.forEach(edge => {
        if (edge.from === nodeId) {
            // This edge goes FROM our node TO another node
            neighbors.push({ id: edge.to, distance: edge.distance });
        } else if (edge.to === nodeId) {
            // This edge goes TO our node FROM another node
            // (we treat edges as bidirectional - you can walk both ways)
            neighbors.push({ id: edge.from, distance: edge.distance });
        }
    });

    return neighbors;
}

// ============================================
// DIRECTION GENERATION
// ============================================

/**
 * Converts a path (array of node IDs) into human-readable directions
 * 
 * @param {Array} path - Array of node IDs representing the route
 * @returns {Array} - Array of direction step objects
 */
function generateDirections(path) {
    const directions = [];
    let totalDistance = 0;

    // First step: starting point
    const startNode = graphData.nodes.find(n => n.id === path[0]);
    directions.push({
        step: 1,
        instruction: `Start at ${startNode.name}`,
        distance: 0,
        isStart: true
    });

    // Generate directions for each segment of the path
    for (let i = 1; i < path.length; i++) {
        const fromNode = graphData.nodes.find(n => n.id === path[i - 1]);
        const toNode = graphData.nodes.find(n => n.id === path[i]);

        // Find the edge connecting these two nodes
        const edge = graphData.edges.find(e =>
            (e.from === path[i - 1] && e.to === path[i]) ||
            (e.to === path[i - 1] && e.from === path[i])
        );

        const distance = edge ? edge.distance : 0;
        totalDistance += distance;

        // Determine the direction/turn needed
        let instruction = '';

        if (i === path.length - 1) {
            // Last step: arrival
            instruction = `Arrive at ${toNode.name}`;
            directions.push({
                step: directions.length + 1,
                instruction,
                distance,
                isEnd: true
            });
        } else {
            // Middle steps: walking directions
            const turnDirection = calculateTurnDirection(path, i);

            if (toNode.type === 'junction') {
                instruction = `Walk ${turnDirection} for ${distance} meters`;
            } else {
                instruction = `Walk ${turnDirection} for ${distance} meters toward ${toNode.name}`;
            }

            directions.push({
                step: directions.length + 1,
                instruction,
                distance
            });
        }
    }

    // Add total distance information
    directions.totalDistance = totalDistance;

    return directions;
}

/**
 * Calculates the turn direction based on the angle between path segments
 * Uses proper geometric calculations to determine left, right, or straight
 * 
 * @param {Array} path - The complete path
 * @param {number} index - Current position in the path
 * @returns {string} - Direction instruction (straight, left, right)
 */
function calculateTurnDirection(path, index) {
    if (index === 1) {
        return 'straight';
    }

    const prevNode = graphData.nodes.find(n => n.id === path[index - 2]);
    const currentNode = graphData.nodes.find(n => n.id === path[index - 1]);
    const nextNode = graphData.nodes.find(n => n.id === path[index]);

    // Calculate directional vectors
    const dx1 = currentNode.x - prevNode.x;
    const dy1 = currentNode.y - prevNode.y;
    const dx2 = nextNode.x - currentNode.x;
    const dy2 = nextNode.y - currentNode.y;

    // Calculate angles using atan2 (gives angle from -PI to PI)
    const angle1 = Math.atan2(dy1, dx1);
    const angle2 = Math.atan2(dy2, dx2);

    // Calculate the angular difference
    let angleDiff = angle2 - angle1;

    // Normalize angle difference to -PI to PI range
    while (angleDiff > Math.PI) angleDiff -= 2 * Math.PI;
    while (angleDiff < -Math.PI) angleDiff += 2 * Math.PI;

    // Convert radians to degrees for easier threshold
    const angleDiffDegrees = angleDiff * (180 / Math.PI);

    console.log(`Turn calculation: angle diff = ${angleDiffDegrees.toFixed(1)}°`);

    // Determine direction based on angle (using 20-degree threshold)
    // Straight: within ±20 degrees
    // Left: positive angle (counterclockwise in screen coordinates means left turn)
    // Right: negative angle
    if (Math.abs(angleDiffDegrees) < 20) {
        return 'straight';
    } else if (angleDiffDegrees > 0) {
        return 'left';
    } else {
        return 'right';
    }
}

// ============================================
// UI DISPLAY
// ============================================

/**
 * Displays the generated directions in the UI
 * 
 * @param {Array} directions - Array of direction steps
 * @param {Array} path - The node path
 */
function displayDirections(directions, path) {
    const outputDiv = document.getElementById('directionsOutput');
    const routeInfoDiv = document.getElementById('routeInfo');

    // Clear previous directions
    outputDiv.innerHTML = '';

    // Create HTML for each direction step
    directions.forEach((dir, index) => {
        if (index === directions.length) return; // Skip the totalDistance property

        const stepDiv = document.createElement('div');
        stepDiv.className = 'direction-step';

        if (dir.isStart) {
            stepDiv.classList.add('start');
        } else if (dir.isEnd) {
            stepDiv.classList.add('end');
        }

        stepDiv.innerHTML = `
            <strong>Step ${dir.step}:</strong> ${dir.instruction}
        `;

        outputDiv.appendChild(stepDiv);
    });

    // Display route summary information
    const startNode = graphData.nodes.find(n => n.id === path[0]);
    const endNode = graphData.nodes.find(n => n.id === path[path.length - 1]);

    routeInfoDiv.innerHTML = `
        <strong>Route Summary:</strong><br>
        From: ${startNode.name}<br>
        To: ${endNode.name}<br>
        Total Distance: ~${directions.totalDistance} meters<br>
        Number of Steps: ${directions.length}
    `;
}

// ============================================
// PATH VISUALIZATION
// ============================================

/**
 * Draws the navigation path on the canvas
 * Highlights the route the student should follow
 * 
 * @param {Array} path - Array of node IDs representing the route
 */
function drawPath(path) {
    // Redraw the base map first
    drawCampusMap();

    // Draw the path as a thick line
    ctx.strokeStyle = '#667eea';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();

    path.forEach((nodeId, index) => {
        const node = graphData.nodes.find(n => n.id === nodeId);

        if (index === 0) {
            ctx.moveTo(node.x, node.y);
        } else {
            ctx.lineTo(node.x, node.y);
        }
    });

    ctx.stroke();

    // Draw start marker (green circle)
    const startNode = graphData.nodes.find(n => n.id === path[0]);
    ctx.fillStyle = '#28a745';
    ctx.beginPath();
    ctx.arc(startNode.x, startNode.y, 15, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'white';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('S', startNode.x, startNode.y);

    // Draw end marker (red circle)
    const endNode = graphData.nodes.find(n => n.id === path[path.length - 1]);
    ctx.fillStyle = '#dc3545';
    ctx.beginPath();
    ctx.arc(endNode.x, endNode.y, 15, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'white';
    ctx.fillText('E', endNode.x, endNode.y);
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Gets information about a node by its ID
 * 
 * @param {string} nodeId - The node ID to look up
 * @returns {Object} - The node object
 */
function getNodeInfo(nodeId) {
    return graphData.nodes.find(n => n.id === nodeId);
}

// ============================================
// END OF CODE
// ============================================

console.log('📚 Campus Navigation System loaded successfully!');
