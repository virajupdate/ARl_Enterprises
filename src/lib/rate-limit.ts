/**
 * In-memory token-bucket rate limiter.
 *
 * O(1) per-op with LRU eviction to bound RAM. Sufficient for a single-instance
 * origin; buckets are not shared across replicas.
 */

export type RateResult = {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetMs: number; // ms until the bucket refills to full
};

export type RateLimiter = {
  check: (key: string) => Promise<RateResult>;
};

// -------------------------- In-memory backend --------------------------

type Bucket = { tokens: number; updatedAt: number };

class LruMap<K, V> extends Map<K, V> {
  constructor(private readonly maxSize: number) {
    super();
  }
  override set(key: K, value: V): this {
    if (this.has(key)) this.delete(key);
    super.set(key, value);
    if (this.size > this.maxSize) {
      // Delete oldest inserted key. Map iteration order is insertion order.
      const oldest = this.keys().next().value as K | undefined;
      if (oldest !== undefined) this.delete(oldest);
    }
    return this;
  }
  override get(key: K): V | undefined {
    const v = super.get(key);
    if (v !== undefined) {
      // Touch — move to newest.
      super.delete(key);
      super.set(key, v);
    }
    return v;
  }
}

function memoryLimiter(opts: { capacity: number; refillPerSec: number; maxKeys?: number }): RateLimiter {
  const buckets = new LruMap<string, Bucket>(opts.maxKeys ?? 10_000);
  return {
    async check(key) {
      const now = Date.now();
      const b = buckets.get(key) ?? { tokens: opts.capacity, updatedAt: now };
      const elapsedSec = (now - b.updatedAt) / 1000;
      const refilled = Math.min(opts.capacity, b.tokens + elapsedSec * opts.refillPerSec);
      const allowed = refilled >= 1;
      const nextTokens = allowed ? refilled - 1 : refilled;
      buckets.set(key, { tokens: nextTokens, updatedAt: now });
      const resetSec = (opts.capacity - nextTokens) / opts.refillPerSec;
      return {
        allowed,
        limit: opts.capacity,
        remaining: Math.max(0, Math.floor(nextTokens)),
        resetMs: Math.max(0, Math.ceil(resetSec * 1000)),
      };
    },
  };
}

// -------------------------- Factory --------------------------

export function createRateLimiter(opts: {
  name: string;
  capacity: number;
  refillPerSec: number;
}): RateLimiter {
  return memoryLimiter({ capacity: opts.capacity, refillPerSec: opts.refillPerSec });
}

/**
 * Best-effort client IP resolver. When behind Cloudflare/Caddy/etc. the real
 * IP is in X-Forwarded-For or CF-Connecting-IP; fall back to the socket peer.
 */
export function clientIp(req: Request): string {
  const h = req.headers;
  const cf = h.get("cf-connecting-ip");
  if (cf) return cf.trim();
  const xff = h.get("x-forwarded-for");
  if (xff) return xff.split(",")[0]!.trim();
  const xrip = h.get("x-real-ip");
  if (xrip) return xrip.trim();
  return "unknown";
}
