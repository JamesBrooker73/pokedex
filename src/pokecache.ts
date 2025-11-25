import { clearInterval } from "timers";

export type CacheEntry<T> = {
  createdAt: number,
  val: T,
}

export class Cache {
  #cache = new Map<string, CacheEntry<any>>();
  #reapIntervalID: NodeJS.Timeout | undefined = undefined;
  #interval: number = 0;

  constructor(interval: number) {
    this.#interval = interval;
    this.#startReapLoop();
  }

  add<T>(key: string, val: T) { 
    this.#cache.set(key, { createdAt: Date.now(), val });
  }

  get<T>(key: string): T | undefined {
    const entry = this.#cache.get(key);
    if (!entry) {
      return undefined;
    }
    return entry.val as T;
  }

  #reap() {
    const now = Date.now();
    for(const [key, cache] of this.#cache) {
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