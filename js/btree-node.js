/**
 * B-Tree Node implementation
 * Represents a single node in the B-Tree structure
 */
class BTreeNode {
  constructor(order, isLeaf = true) {
    this.order = order;
    this.keys = [];
    this.children = [];
    this.isLeaf = isLeaf;
  }

  isFull() {
    return this.keys.length === this.order - 1;
  }

  insertNonFull(key) {
    let i = this.keys.length - 1;

    if (this.isLeaf) {
      // Insert key directly in sorted order
      this.keys.push(0);
      while (i >= 0 && this.keys[i] > key) {
        this.keys[i + 1] = this.keys[i];
        i--;
      }
      this.keys[i + 1] = key;
    } else {
      // Find child where key should be inserted
      while (i >= 0 && this.keys[i] > key) {
        i--;
      }
      i++;

      // Split child if it's full
      if (this.children[i].isFull()) {
        this.splitChild(i);
        if (this.keys[i] < key) {
          i++;
        }
      }

      this.children[i].insertNonFull(key);
    }
  }

  splitChild(i) {
    const order = this.order;
    const fullChild = this.children[i];
    const newChild = new BTreeNode(order, fullChild.isLeaf);
    const mid = Math.floor((order - 1) / 2);

    // Copy right half of keys to new child
    newChild.keys = fullChild.keys.splice(mid + 1);

    // Move middle key up
    const upKey = fullChild.keys.splice(mid, 1)[0];

    // Copy right half of children if not a leaf
    if (!fullChild.isLeaf) {
      newChild.children = fullChild.children.splice(mid + 1);
    }

    // Insert new child and key into current node
    this.children.splice(i + 1, 0, newChild);
    this.keys.splice(i, 0, upKey);
  }

  search(key) {
    let i = 0;
    while (i < this.keys.length && key > this.keys[i]) {
      i++;
    }

    if (i < this.keys.length && key === this.keys[i]) {
      return this;
    }

    return this.isLeaf ? null : this.children[i].search(key);
  }

  delete(key) {
    let idx = 0;
    while (idx < this.keys.length && this.keys[idx] < key) {
      idx++;
    }

    if (idx < this.keys.length && this.keys[idx] === key) {
      if (this.isLeaf) {
        this.keys.splice(idx, 1);
      } else {
        this.deleteFromNonLeaf(idx);
      }
    } else {
      if (this.isLeaf) {
        return;
      }

      const isInSubtree = idx === this.keys.length;

      if (this.children[idx].keys.length < Math.ceil(this.order / 2)) {
        // Borrow from left sibling
        if (idx > 0 && this.children[idx - 1].keys.length >= Math.ceil(this.order / 2)) {
          const child = this.children[idx];
          const left = this.children[idx - 1];
          child.keys.unshift(this.keys[idx - 1]);
          if (!child.isLeaf) {
            child.children.unshift(left.children.pop());
          }
          this.keys[idx - 1] = left.keys.pop();
        }
        // Borrow from right sibling
        else if (
          idx < this.keys.length &&
          this.children[idx + 1].keys.length >= Math.ceil(this.order / 2)
        ) {
          const child = this.children[idx];
          const right = this.children[idx + 1];
          child.keys.push(this.keys[idx]);
          if (!child.isLeaf) {
            child.children.push(right.children.shift());
          }
          this.keys[idx] = right.keys.shift();
        }
        // Merge with sibling
        else {
          if (idx < this.keys.length) {
            this.merge(idx);
          } else {
            this.merge(idx - 1);
            idx--;
          }
        }
      }

      this.children[idx].delete(key);
    }
  }

  deleteFromNonLeaf(idx) {
    const key = this.keys[idx];

    if (this.children[idx].keys.length >= Math.ceil(this.order / 2)) {
      // Get predecessor
      let pred = this.children[idx];
      while (!pred.isLeaf) {
        pred = pred.children[pred.children.length - 1];
      }
      const predKey = pred.keys[pred.keys.length - 1];
      this.keys[idx] = predKey;
      this.children[idx].delete(predKey);
    } else if (this.children[idx + 1].keys.length >= Math.ceil(this.order / 2)) {
      // Get successor
      let succ = this.children[idx + 1];
      while (!succ.isLeaf) {
        succ = succ.children[0];
      }
      const succKey = succ.keys[0];
      this.keys[idx] = succKey;
      this.children[idx + 1].delete(succKey);
    } else {
      this.merge(idx);
      this.children[idx].delete(key);
    }
  }

  merge(idx) {
    const child = this.children[idx];
    const sibling = this.children[idx + 1];

    // Move key from current node to child
    child.keys.push(this.keys[idx], ...sibling.keys);

    // Move children if not a leaf
    if (!child.isLeaf) {
      child.children.push(...sibling.children);
    }

    // Remove key and sibling from current node
    this.keys.splice(idx, 1);
    this.children.splice(idx + 1, 1);
  }
}
