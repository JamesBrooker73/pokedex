import { clearInterval } from "timers";
export class Cache {
    #cache = new Map();
    #reapIntervalID = undefined;
    #interval = 0;
    constructor(interval) {
        this.#interval = interval;
        this.#startReapLoop();
    }
    add(key, val) {
        this.#cache.set(key, { createdAt: Date.now(), val });
    }
    get(key) {
        const entry = this.#cache.get(key);
        if (!entry) {
            return undefined;
        }
        return entry.val;
    }
    #reap() {
        const now = Date.now();
        for (const [key, cache] of this.#cache) {
            if (now - cache.createdAt > this.#interval) {
                this.#cache.delete(key);
            }
        }
    }
    #startReapLoop() {
        this.#reapIntervalID = setInterval(() => this.#reap(), this.#interval);
    }
    stopReapLoop() {
        if (this.#reapIntervalID !== undefined) {
            clearInterval(this.#reapIntervalID);
            this.#reapIntervalID = undefined;
        }
    }
}
