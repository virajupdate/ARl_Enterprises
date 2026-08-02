import { env } from "./env";

type Level = "debug" | "info" | "warn" | "error";
const order: Record<Level, number> = { debug: 10, info: 20, warn: 30, error: 40 };

function should(level: Level): boolean {
  return order[level] >= order[env.LOG_LEVEL];
}

function serialize(level: Level, msg: string, fields?: Record<string, unknown>) {
  // Structured JSON logs are cheap to parse in Loki / Datadog / CloudWatch.
  const line = {
    ts: new Date().toISOString(),
    level,
    msg,
    ...fields,
  };
  return JSON.stringify(line);
}

function emit(level: Level, msg: string, fields?: Record<string, unknown>) {
  if (!should(level)) return;
  const line = serialize(level, msg, fields);
  // Route by level so log processors can split streams.
  if (level === "error") console.error(line);
  else if (level === "warn") console.warn(line);
  else console.log(line);
}

export const log = {
  debug: (msg: string, fields?: Record<string, unknown>) => emit("debug", msg, fields),
  info: (msg: string, fields?: Record<string, unknown>) => emit("info", msg, fields),
  warn: (msg: string, fields?: Record<string, unknown>) => emit("warn", msg, fields),
  error: (msg: string, fields?: Record<string, unknown>) => emit("error", msg, fields),
  child: (bindings: Record<string, unknown>) => ({
    debug: (m: string, f?: Record<string, unknown>) => emit("debug", m, { ...bindings, ...f }),
    info: (m: string, f?: Record<string, unknown>) => emit("info", m, { ...bindings, ...f }),
    warn: (m: string, f?: Record<string, unknown>) => emit("warn", m, { ...bindings, ...f }),
    error: (m: string, f?: Record<string, unknown>) => emit("error", m, { ...bindings, ...f }),
  }),
};
