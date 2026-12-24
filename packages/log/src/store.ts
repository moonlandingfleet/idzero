/**
 * Local append-only JSONL store. One canonical record per line.
 * The store never mutates or rewrites existing lines; append-only is a
 * property of this class and of the chain rules in chain.ts.
 */
import { appendFileSync, existsSync, readFileSync } from "node:fs";
import { canonicalJson } from "./canonical.ts";
import type { LogRecord } from "./chain.ts";

export class FileLogStore {
  private readonly filePath: string;

  constructor(path: string) {
    this.filePath = path;
  }

  append(record: LogRecord): void {
    appendFileSync(this.filePath, canonicalJson(record) + "\n", "utf8");
  }

  readAll(): LogRecord[] {
    if (!existsSync(this.filePath)) return [];
    const lines = readFileSync(this.filePath, "utf8")
      .split("\n")
      .filter((line) => line.trim().length > 0);
    return lines.map((line) => JSON.parse(line) as LogRecord);
  }
}