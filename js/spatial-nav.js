export class SpatialNavigation {
    constructor(containerSelector, itemSelector) {
        this.container = document.querySelector(containerSelector);
        this.itemSelector = itemSelector;
        this.items = [];
        this.currentIndex = -1;
        this.columns = 0;

        this.handleKeyDown = this.handleKeyDown.bind(this);
    }

    init() {
        window.addEventListener('keydown', this.handleKeyDown);
        this.refreshItems();

        // Calculate grid columns on resize
        window.addEventListener('resize', () => this.calculateGrid());
    }

    refreshItems() {
        this.items = Array.from(document.querySelectorAll(this.itemSelector));
        this.calculateGrid();

        // Reset focus if lost or new items
        if (this.items.length > 0) {
            if (this.currentIndex === -1 || this.currentIndex >= this.items.length) {
                this.focus(0);
            } else {
                this.focus(this.currentIndex);
            }
        }
    }

    calculateGrid() {
        if (this.items.length === 0) return;

        const containerWidth = this.container.offsetWidth;
        const itemWidth = this.items[0].offsetWidth;
        // Simple approximation of columns based on item width + gap (approx)
        // A robust implementation might check offsetTop, but this is usually sufficient for fixed grids
        const itemRect = this.items[0].getBoundingClientRect();
        const nextItemRect = this.items[1] ? this.items[1].getBoundingClientRect() : null;

        if (nextItemRect && nextItemRect.top === itemRect.top) {
            // If 2nd item is on same row
            // Determine exact columns by checking how many fit in row
            let count = 1;
            for (let i = 1; i < this.items.length; i++) {
                if (this.items[i].getBoundingClientRect().top !== itemRect.top) break;
                count++;
            }
            this.columns = count;
        } else {
            this.columns = 1; // Single column
        }
        console.log(`Grid calculated: ${this.columns} columns`);
    }

    focus(index) {
        if (index < 0 || index >= this.items.length) return;

        // Remove previous focus
        if (this.currentIndex >= 0 && this.items[this.currentIndex]) {
            this.items[this.currentIndex].classList.remove('focused');
        }

        this.currentIndex = index;
        const newItem = this.items[this.currentIndex];
        newItem.classList.add('focused');

        // Scroll into view if needed
        newItem.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
    }

    handleKeyDown(e) {
        if (this.items.length === 0) return;

        let nextIndex = this.currentIndex;

        switch (e.key) { // WebOS remotes confirm to standard key codes mostly
            case 'ArrowRight':
                if ((this.currentIndex + 1) % this.columns !== 0) { // If not last in row
                    nextIndex++;
                }
                break;
            case 'ArrowLeft':
                if (this.currentIndex % this.columns !== 0) { // If not first in row
                    nextIndex--;
                }
                break;
            case 'ArrowUp':
                nextIndex -= this.columns;
                break;
            case 'ArrowDown':
                nextIndex += this.columns;
                break;
            case 'Enter':
                if (this.currentIndex >= 0) {
                    this.items[this.currentIndex].click();
                }
                break;
            case 'Back': // WebOS back button usually
            case 'WebOSBack':
                // Let default behavior happen or handle app exit
                break;
        }

        // Boundary checks
        if (nextIndex >= 0 && nextIndex < this.items.length) {
            this.focus(nextIndex);
            e.preventDefault(); // Stop page scrolling
        }
    }
}
