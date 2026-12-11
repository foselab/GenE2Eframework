import logging
import os
import signal
import subprocess
import threading
import time
from typing import List, Optional, Tuple

logger = logging.getLogger(__name__)


class PowerMonitor:
    """Measure the average GPU and CPU power draw during a generation call."""

    def __init__(self, interval_seconds: float = 1.0, gpu_index: int = 0):
        self.interval_seconds = interval_seconds
        self.gpu_index = gpu_index
        self.gpu_power_avg_w: Optional[float] = None
        self.cpu_power_avg_w: Optional[float] = None
        self.sample_count = 0
        self.cpu_sample_count = 0

        self._samples: List[Tuple[float, float]] = []
        self._cpu_samples: List[Tuple[float, float]] = []
        self._stop_event = threading.Event()
        self._thread: Optional[threading.Thread] = None
        self._last_error: Optional[str] = None

        self._cpu_process: Optional[subprocess.Popen] = None
        self._cpu_thread: Optional[threading.Thread] = None
        self._cpu_error: Optional[str] = None

    def start(self) -> None:
        """Start sampling immediately before the generation call."""
        self._samples = []
        self._cpu_samples = []
        self.gpu_power_avg_w = None
        self.cpu_power_avg_w = None
        self.sample_count = 0
        self.cpu_sample_count = 0
        self._last_error = None
        self._cpu_error = None
        self._stop_event.clear()

        self._start_gpu()
        self._start_cpu()

    def stop(self) -> Optional[float]:
        """Stop sampling and calculate the time-weighted averages."""
        self._stop_gpu()
        self._stop_cpu()
        return self.gpu_power_avg_w

    def _start_gpu(self) -> None:
        first_sample = self._read_gpu_power()
        if first_sample is not None:
            self._samples.append((time.monotonic(), first_sample))

        self._thread = threading.Thread(
            target=self._gpu_sample_loop,
            name="gpu-power-sampler",
            daemon=True,
        )
        self._thread.start()

    def _stop_gpu(self) -> None:
        self._stop_event.set()
        if self._thread is not None:
            self._thread.join(timeout=max(5.0, self.interval_seconds + 2.0))

        # Include the final state, so a short generation also has two samples.
        last_sample = self._read_gpu_power()
        if last_sample is not None:
            self._samples.append((time.monotonic(), last_sample))

        self.sample_count = len(self._samples)
        self.gpu_power_avg_w = self._average(self._samples)
        if self.gpu_power_avg_w is None:
            logger.warning("GPU power average not available: %s", self._last_error or "no samples")

    def _start_cpu(self) -> None:
        command = [
            "sudo",
            "-n",
            "turbostat",
            "--show",
            "PkgWatt",
            "--interval",
            f"{self.interval_seconds:g}",
        ]
        try:
            popen_kwargs = {
                "stdout": subprocess.PIPE,
                "stderr": subprocess.STDOUT,
                "text": True,
                "bufsize": 1,
            }
            if os.name != "nt":
                # Keep the sudo wrapper and its turbostat child in one process group,
                # so stop() can terminate both of them.
                popen_kwargs["start_new_session"] = True
            self._cpu_process = subprocess.Popen(command, **popen_kwargs)
        except (FileNotFoundError, OSError) as exc:
            self._cpu_error = str(exc)
            logger.warning("CPU power sampling not available: %s", exc)
            self._cpu_process = None
            return

        self._cpu_thread = threading.Thread(
            target=self._cpu_sample_loop,
            name="cpu-power-sampler",
            daemon=True,
        )
        self._cpu_thread.start()

    def _stop_cpu(self) -> None:
        process = self._cpu_process
        if process is not None:
            try:
                if os.name != "nt":
                    os.killpg(os.getpgid(process.pid), signal.SIGTERM)
                else:
                    process.terminate()
                process.wait(timeout=5)
            except (subprocess.TimeoutExpired, OSError):
                try:
                    if os.name != "nt":
                        os.killpg(os.getpgid(process.pid), signal.SIGKILL)
                    else:
                        process.kill()
                except OSError:
                    pass

        if self._cpu_thread is not None:
            self._cpu_thread.join(timeout=max(5.0, self.interval_seconds + 2.0))

        self._cpu_process = None
        self._cpu_thread = None
        self.cpu_sample_count = len(self._cpu_samples)
        self.cpu_power_avg_w = self._average(self._cpu_samples)
        if self.cpu_power_avg_w is None:
            logger.warning("CPU power average not available: %s", self._cpu_error or "no samples")

    def _gpu_sample_loop(self) -> None:
        while not self._stop_event.wait(self.interval_seconds):
            value = self._read_gpu_power()
            if value is not None:
                self._samples.append((time.monotonic(), value))

    def _cpu_sample_loop(self) -> None:
        process = self._cpu_process
        if process is None or process.stdout is None:
            return

        header_seen = False
        for line in process.stdout:
            stripped = line.strip()
            if not stripped:
                continue
            if stripped == "PkgWatt":
                header_seen = True
                continue
            if not header_seen:
                continue
            try:
                value = float(stripped.split()[0].replace(",", "."))
            except ValueError:
                continue
            self._cpu_samples.append((time.monotonic(), value))

    @staticmethod
    def _average(samples: List[Tuple[float, float]]) -> Optional[float]:
        if not samples:
            return None
        if len(samples) == 1:
            return round(samples[0][1], 2)

        weighted_power = 0.0
        duration = 0.0
        for (time_a, power_a), (time_b, _) in zip(samples, samples[1:]):
            delta = time_b - time_a
            if delta <= 0:
                continue
            weighted_power += power_a * delta
            duration += delta

        if duration <= 0:
            return round(samples[-1][1], 2)
        return round(weighted_power / duration, 2)

    def _read_gpu_power(self) -> Optional[float]:
        command = [
            "nvidia-smi",
            f"--id={self.gpu_index}",
            "--query-gpu=power.draw",
            "--format=csv,noheader,nounits",
        ]
        try:
            result = subprocess.run(
                command,
                capture_output=True,
                text=True,
                timeout=2,
                check=False,
            )
        except (FileNotFoundError, subprocess.TimeoutExpired, OSError) as exc:
            self._last_error = str(exc)
            logger.debug("Unable to read GPU power: %s", exc)
            return None

        if result.returncode != 0:
            self._last_error = (result.stderr or result.stdout or "").strip()
            logger.debug("nvidia-smi returned %s: %s", result.returncode, self._last_error)
            return None

        first_line = (result.stdout or "").strip().splitlines()
        if not first_line:
            self._last_error = "empty nvidia-smi output"
            return None

        raw_value = first_line[0].strip()
        if not raw_value or raw_value.upper() in {"N/A", "[N/A]"}:
            self._last_error = f"power not available: {raw_value!r}"
            return None

        try:
            return float(raw_value.replace(",", "."))
        except ValueError:
            self._last_error = f"invalid power value: {raw_value!r}"
            return None
