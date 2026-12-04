/**
 * Starts a checkout's own t3 server against a throwaway base dir, so the
 * server serves that checkout's `apps/web/dist` and never touches ~/.t3.
 */

import { type ChildProcess, spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { nodeBin, type Target } from "./config";

export interface RunningServer {
  origin: string;
  pairingUrl: string;
  stop: () => Promise<void>;
}

const STARTUP_TIMEOUT_MS = 90_000;

export const startServer = async (
  target: Target,
  port: number,
): Promise<RunningServer> => {
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), `t3-bench-${target.id}-`));
  const baseDir = path.join(scratch, "home");
  const projectDir = path.join(scratch, "project");
  fs.mkdirSync(projectDir, { recursive: true });

  const child: ChildProcess = spawn(
    nodeBin,
    [
      path.join(target.root, "apps/server/src/bin.ts"),
      "serve",
      "--base-dir",
      baseDir,
      "--host",
      "127.0.0.1",
      "--port",
      String(port),
    ],
    { cwd: projectDir, stdio: ["ignore", "pipe", "pipe"] },
  );

  let output = "";
  const pairingUrl = await new Promise<string>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`${target.id}: server not ready after ${STARTUP_TIMEOUT_MS}ms\n${output.slice(-2000)}`));
    }, STARTUP_TIMEOUT_MS);
    const onData = (chunk: Buffer) => {
      output += chunk.toString();
      const match = output.match(/Pairing URL: (\S+)/);
      if (match?.[1]) {
        clearTimeout(timer);
        resolve(match[1]);
      }
    };
    child.stdout?.on("data", onData);
    child.stderr?.on("data", onData);
    child.once("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`${target.id}: server exited with ${code}\n${output.slice(-2000)}`));
    });
  });

  return {
    origin: `http://127.0.0.1:${port}`,
    pairingUrl,
    stop: async () => {
      if (child.exitCode === null) {
        const exited = new Promise((resolve) => child.once("exit", resolve));
        child.kill("SIGTERM");
        await Promise.race([exited, new Promise((r) => setTimeout(r, 5_000))]);
        if (child.exitCode === null) child.kill("SIGKILL");
      }
      fs.rmSync(scratch, { recursive: true, force: true });
    },
  };
};
