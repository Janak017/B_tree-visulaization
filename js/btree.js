/**
 * B-Tree implementation
 * A self-balancing search tree with multiple keys per node
 */
class BTree {
  constructor(order) {
    this.root = null;
    this.order = order;
  }

  search(key) {
    return this.root ? this.root.search(key) : null;
  }

  insert(key) {
    // Prevent duplicate insertions
    if (this.search(key)) {
      return false;
    }

    // Create root if empty
    if (!this.root) {
      this.root = new BTreeNode(this.order);
      this.root.keys.push(key);
      return true;
    }

    // Split root if full
    if (this.root.isFull()) {
      const newRoot = new BTreeNode(this.order, false);
      newRoot.children.push(this.root);
      newRoot.splitChild(0);
      this.root = newRoot;
    }

    this.root.insertNonFull(key);
    return true;
  }

  delete(key) {
    // Check if key exists
    if (!this.root || !this.search(key)) {
      return false;
    }

    this.root.delete(key);

    // If root is empty after deletion, make its only child the new root
    if (this.root.keys.length === 0) {
      this.root = this.root.isLeaf ? null : this.root.children[0];
    }

    return true;
  }

  isEmpty() {
    return this.root === null;
  }

  getRoot() {
    return this.root;
  }

  clear() {
    this.root = null;
  }
}
