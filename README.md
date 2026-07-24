# B-Tree Visualizer

An interactive web-based B-Tree data structure visualizer with animated insertion and deletion operations.

## Features

- 🌳 Visualize B-Tree structures with dynamic rendering
- ➕ Insert nodes with custom B-Tree order (degree)
- ❌ Delete nodes while maintaining B-Tree properties
- 🎨 Interactive UI with visual feedback
- 🔄 Clear and reset functionality

## Project Structure

```
.
├── index.html          # Main HTML entry point
├── css/
│   └── styles.css      # Global styles and animations
├── js/
│   ├── btree.js        # B-Tree data structure implementation
│   ├── btree-node.js   # B-Tree node class
│   ├── visualizer.js   # Tree visualization logic
│   └── app.js          # Main application controller
├── README.md           # This file
└── .gitignore          # Git ignore rules
```

## Usage

Open `index.html` in a web browser to start using the visualizer.

### Controls

- **Order (m)**: Set the B-Tree order (2-6)
- **Value**: Enter a number to insert or delete
- **Insert**: Add a new value to the B-Tree
- **Delete**: Remove a value from the B-Tree
- **Clear**: Reset the tree to empty state

## How It Works

The visualizer implements a standard B-Tree with the following operations:

- **Insertion**: Values are inserted maintaining B-Tree properties (keys sorted, balanced)
- **Deletion**: Values are removed while rebalancing the tree as needed
- **Visualization**: Tree is rendered as connected nodes with keys displayed

## License

MIT
