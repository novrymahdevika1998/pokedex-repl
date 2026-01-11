export type CacheEntry<T> = {
  createdAt: number;
  val: T;
}

export class Cache {
  #cache = new Map<string, CacheEntry<any>>();
  #reapIntervalId: NodeJS.Timeout | undefined = undefined;
  #interval: number = 0;

  constructor(
    interval: number
  ) {
    this.#interval = interval;
    this.#startReapLoop()
  }

  add<T>(key: string, val: T) {
    this.#cache.set(key, {
      createdAt: Date.now(),
      val,
    })
  }

  get<T>(key: string) {
    const res = this.#cache.get(key)

    if (!res) return undefined

    return res.val as T;
  }

  #reap() {
    for (const [key, val] of this.#cache.entries()) {
      if (val.createdAt < Date.now() - this.#interval) {
        this.#cache.delete(key)
      }
    }
  }

  #startReapLoop() {
    this.#reapIntervalId = setInterval(() => {
      this.#reap()
    }, this.#interval)
  }

  stopReapLoop() {
    if (this.#reapIntervalId) {
      clearInterval(this.#reapIntervalId)
    }

    this.#reapIntervalId = undefined
  }
}