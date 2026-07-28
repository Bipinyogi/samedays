import net from "node:net";

export function hasExited(child) {
  return child.exitCode !== null || child.signalCode !== null;
}

export async function allocateEphemeralPort(host = "127.0.0.1") {
  const server = net.createServer();

  try {
    await new Promise((resolve, reject) => {
      server.once("error", reject);
      server.listen(0, host, resolve);
    });

    const address = server.address();
    if (!address || typeof address === "string") {
      throw new Error("Unable to allocate an ephemeral TCP port");
    }

    return address.port;
  } finally {
    if (server.listening) {
      await new Promise((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()));
      });
    }
  }
}

export function waitForOwnedProcessReady(
  child,
  output,
  {
    timeoutMs = 60_000,
    readyPattern = /\bReady in\b|\bLocal:\s*https?:\/\//i,
  } = {},
) {
  return new Promise((resolve, reject) => {
    if (hasExited(child)) {
      reject(
        new Error(
          `Next.js exited before emitting readiness.\n${output.join("")}`,
        ),
      );
      return;
    }

    let startupOutput = "";
    let settled = false;
    const timer = setTimeout(() => {
      finish(
        reject,
        new Error(
          `Timed out waiting for owned Next.js readiness output.\n${output.join("")}`,
        ),
      );
    }, timeoutMs);

    const onData = (chunk) => {
      const text = chunk.toString();
      output.push(text);
      startupOutput = `${startupOutput}${text}`.slice(-8_192);
      if (readyPattern.test(startupOutput)) finish(resolve);
    };
    const onExit = (code, signal) => {
      finish(
        reject,
        new Error(
          `Next.js exited before readiness (code ${code}, signal ${signal}).\n${output.join("")}`,
        ),
      );
    };
    const finish = (settle, value) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      child.stdout?.off("data", onData);
      child.stderr?.off("data", onData);
      child.off("exit", onExit);
      settle(value);
    };

    child.stdout?.on("data", onData);
    child.stderr?.on("data", onData);
    child.once("exit", onExit);
  });
}

function waitForExitWithin(exitPromise, timeoutMs) {
  let timer;
  return Promise.race([
    exitPromise.then(() => true),
    new Promise((resolve) => {
      timer = setTimeout(() => resolve(false), timeoutMs);
    }),
  ]).finally(() => clearTimeout(timer));
}

export async function stopOwnedProcess(
  child,
  { termTimeoutMs = 5_000, killTimeoutMs = 2_000 } = {},
) {
  if (!child || hasExited(child)) return;

  const exitPromise = new Promise((resolve) => {
    child.once("exit", (code, signal) => resolve({ code, signal }));
  });

  child.kill("SIGTERM");
  const terminated = await waitForExitWithin(exitPromise, termTimeoutMs);
  if (terminated || hasExited(child)) return;

  child.kill("SIGKILL");
  const killed = await waitForExitWithin(exitPromise, killTimeoutMs);
  if (killed || hasExited(child)) return;

  throw new Error(
    `Owned Next.js process did not exit after SIGTERM and SIGKILL within ${termTimeoutMs + killTimeoutMs}ms`,
  );
}
