/**
 * PriorityQueue.js
 * 
 * Min-heap based priority queue implementation for Huffman tree construction.
 */

export class PriorityQueue {
    /**
     * Create a priority queue
     * @param {Function} compareFn - Comparison function (a, b) => number
     */
    constructor(compareFn = (a, b) => a - b) {
        this.heap = [];
        this.compareFn = compareFn;
    }

    /**
     * Get parent index
     * @param {number} index - Child index
     * @returns {number} Parent index
     */
    parent(index) {
        return Math.floor((index - 1) / 2);
    }

    /**
     * Get left child index
     * @param {number} index - Parent index
     * @returns {number} Left child index
     */
    leftChild(index) {
        return 2 * index + 1;
    }

    /**
     * Get right child index
     * @param {number} index - Parent index
     * @returns {number} Right child index
     */
    rightChild(index) {
        return 2 * index + 2;
    }

    /**
     * Swap two elements
     * @param {number} i - First index
     * @param {number} j - Second index
     */
    swap(i, j) {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }

    /**
     * Add element to queue
     * @param {*} element - Element to add
     */
    enqueue(element) {
        this.heap.push(element);
        this.bubbleUp(this.heap.length - 1);
    }

    /**
     * Remove and return minimum element
     * @returns {*} Minimum element
     */
    dequeue() {
        if (this.isEmpty()) {
            throw new Error('Priority queue is empty');
        }

        const min = this.heap[0];
        const last = this.heap.pop();

        if (this.heap.length > 0) {
            this.heap[0] = last;
            this.bubbleDown(0);
        }

        return min;
    }

    /**
     * Bubble up element to maintain heap property
     * @param {number} index - Element index
     */
    bubbleUp(index) {
        while (index > 0) {
            const parentIndex = this.parent(index);
            
            if (this.compareFn(this.heap[index], this.heap[parentIndex]) >= 0) {
                break;
            }

            this.swap(index, parentIndex);
            index = parentIndex;
        }
    }

    /**
     * Bubble down element to maintain heap property
     * @param {number} index - Element index
     */
    bubbleDown(index) {
        while (true) {
            const left = this.leftChild(index);
            const right = this.rightChild(index);
            let smallest = index;

            if (left < this.heap.length && 
                this.compareFn(this.heap[left], this.heap[smallest]) < 0) {
                smallest = left;
            }

            if (right < this.heap.length && 
                this.compareFn(this.heap[right], this.heap[smallest]) < 0) {
                smallest = right;
            }

            if (smallest === index) break;

            this.swap(index, smallest);
            index = smallest;
        }
    }

    /**
     * Get element at front without removing
     * @returns {*} Minimum element
     */
    peek() {
        if (this.isEmpty()) {
            throw new Error('Priority queue is empty');
        }
        return this.heap[0];
    }

    /**
     * Check if queue is empty
     * @returns {boolean} True if empty
     */
    isEmpty() {
        return this.heap.length === 0;
    }

    /**
     * Get queue size
     * @returns {number} Number of elements
     */
    size() {
        return this.heap.length;
    }

    /**
     * Clear the queue
     */
    clear() {
        this.heap = [];
    }
}
