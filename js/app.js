/**
 * Main Application Controller
 * Handles user interactions and coordinates between BTree and Visualizer
 */
class BTreeApp {
  constructor() {
    this.btree = new BTree(3);
    this.visualizer = new BTreeVisualizer('treeContainer');
    this.setupEventListeners();
    this.visualizer.visualize(this.btree);
  }

  setupEventListeners() {
    document.getElementById('insertBtn').addEventListener('click', () => this.insertValue());
    document.getElementById('deleteBtn').addEventListener('click', () => this.deleteValue());
    document.getElementById('clearBtn').addEventListener('click', () => this.clearTree());
    document.getElementById('value').addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        this.insertValue();
      }
    });
  }

  insertValue() {
    const valueInput = document.getElementById('value');
    const degreeInput = document.getElementById('degree');

    const val = parseInt(valueInput.value);
    const m = parseInt(degreeInput.value);

    if (isNaN(val)) {
      alert('Please enter a valid number');
      return;
    }

    if (m < 2 || m > 6) {
      alert('Order must be between 2 and 6');
      return;
    }

    // Create new tree if order changed
    if (this.btree.order !== m) {
      this.btree = new BTree(m);
    }

    const inserted = this.btree.insert(val);

    if (!inserted) {
      alert(`Value ${val} already exists in the tree`);
    }

    valueInput.value = '';
    this.visualizer.visualize(this.btree);
  }

  deleteValue() {
    const valueInput = document.getElementById('value');
    const val = parseInt(valueInput.value);

    if (isNaN(val)) {
      alert('Please enter a valid number');
      return;
    }

    const deleted = this.btree.delete(val);

    if (!deleted) {
      alert(`Value ${val} not found in the tree`);
    }

    valueInput.value = '';
    this.visualizer.visualize(this.btree);
  }

  clearTree() {
    const degreeInput = document.getElementById('degree');
    const m = parseInt(degreeInput.value);

    if (m < 2 || m > 6) {
      alert('Order must be between 2 and 6');
      return;
    }

    this.btree = new BTree(m);
    this.visualizer.visualize(this.btree);
  }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new BTreeApp();
});
