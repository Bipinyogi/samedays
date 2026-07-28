import { EventEmitter } from "node:events";
import net from "node:net";
import { describe, expect, it } from "vitest";
import {
  allocateEphemeralPort,
  stopOwnedProcess,
} from "./editorial-verifier-helpers.mjs";

class FakeChild extends EventEmitter {
  exitCode = null;
  signalCode = null;
  signals = [];

  constructor(onSignal) {
    super();
    this.onSignal = onSignal;
  }

  kill(signal) {
    this.signals.push(signal);
    this.onSignal?.(signal, this);
    return true;
  }

  exitWithSignal(signal) {
    this.signalCode = signal;
    this.emit("exit", null, signal);
  }
}

describe("editorial verifier helpers", () => {
  it("allocates an ephemeral loopback port that is released for reuse", async () => {
    const port = await allocateEphemeralPort();
    const server = net.createServer();

    await new Promise((resolve, reject) => {
      server.once("error", reject);
      server.listen(port, "127.0.0.1", resolve);
    });

    expect(port).toBeGreaterThan(0);
    await new Promise((resolve) => server.close(resolve));
  });

  it("stops an owned process after graceful SIGTERM", async () => {
    const child = new FakeChild((signal, process) => {
      if (signal === "SIGTERM") {
        queueMicrotask(() => process.exitWithSignal(signal));
      }
    });

    await stopOwnedProcess(child, { termTimeoutMs: 20, killTimeoutMs: 20 });

    expect(child.signals).toEqual(["SIGTERM"]);
    expect(child.signalCode).toBe("SIGTERM");
  });

  it("forces shutdown after the graceful timeout without awaiting a second exit", async () => {
    const child = new FakeChild((signal, process) => {
      if (signal === "SIGKILL") {
        queueMicrotask(() => process.exitWithSignal(signal));
      }
    });

    await stopOwnedProcess(child, { termTimeoutMs: 5, killTimeoutMs: 20 });

    expect(child.signals).toEqual(["SIGTERM", "SIGKILL"]);
    expect(child.signalCode).toBe("SIGKILL");
  });
});
