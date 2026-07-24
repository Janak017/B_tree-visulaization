/**
 * B-Tree Visualizer
 * Handles rendering and visualization of B-Tree structures
 */
class BTreeVisualizer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.positions = new Map();
  }

  clear() {
    this.container.innerHTML = '';
    this.positions.clear();
  }

  visualize(btree) {
    this.clear();

    // Handle empty tree
    if (!btree.root) {
      this.container.classList.add('empty');
      this.container.innerHTML = '🌱 Empty B-Tree';
      return;
    }

    this.container.classList.remove('empty');

    // Calculate positions
    this.calculatePositions(btree.root);

    // Draw the tree
    this.drawNode(btree.root);
  }

  calculatePositions(node, level = 0, left = 0, right = 1000) {
    if (!node) {
      return;
    }

    const totalWidth = node.keys.length * 40 + 10;
    const centerX = (left + right) / 2;
    const x = centerX - totalWidth / 2;
    const y = level * 80;

    this.positions.set(node, { x, y });

    // Position children
    if (!node.isLeaf) {
      const childWidth = (right - left) / node.children.length;
      for (let i = 0; i < node.children.length; i++) {
        this.calculatePositions(
          node.children[i],
          level + 1,
          left + i * childWidth,
          left + (i + 1) * childWidth
        );
      }
    }
  }

  drawNode(node) {
    if (!node) {
      return;
    }

    const pos = this.positions.get(node);

    // Create node element
    const nodeEl = document.createElement('div');
    nodeEl.className = 'node';
    nodeEl.style.left = pos.x + 'px';
    nodeEl.style.top = pos.y + 'px';

    // Add keys to node
    for (let key of node.keys) {
      const keyEl = document.createElement('div');
      keyEl.className = 'key';
      keyEl.textContent = key;
      nodeEl.appendChild(keyEl);
    }

    this.container.appendChild(nodeEl);

    // Draw connections to children
    if (!node.isLeaf) {
      for (let i = 0; i < node.children.length; i++) {
        const child = node.children[i];
        const childPos = this.positions.get(child);

        // Calculate line parameters
        const dx = childPos.x - pos.x;
        const dy = childPos.y - pos.y;
        const length = Math.sqrt(dx * dx + dy * dy);
        const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

        // Create connection line
        const line = document.createElement('div');
        line.className = 'connection';
        line.style.left = pos.x + nodeEl.offsetWidth / 2 + 'px';
        line.style.top = pos.y + nodeEl.offsetHeight + 'px';
        line.style.width = length + 'px';
        line.style.transform = `rotate(${angle}deg)`;

        this.container.appendChild(line);

        // Draw child
        this.drawNode(child);
      }
    }
  }

  highlightKey(key) {
    const keys = this.container.querySelectorAll('.key');
    keys.forEach((keyEl) => {
      if (parseInt(keyEl.textContent) === key) {
        keyEl.classList.add('highlighted');
        setTimeout(() => {
          keyEl.classList.remove('highlighted');
        }, 500);
      }
    });
  }
}
