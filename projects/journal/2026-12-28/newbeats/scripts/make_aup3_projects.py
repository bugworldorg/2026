#!/usr/bin/env python3
"""Wrap each raw template beat WAV in a single-track Audacity project.
Drives Audacity via mod-script-pipe under Xvfb, sequentially.
Usage: make_aup3_projects.py START END   (beats 000-199)
Writes beat-NNN/NNN.aup3 beside beat-NNN/NNN.wav.
Bugs are free !!!
"""
import glob, os, re, select, subprocess, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))
HOME = "/tmp/audacity-beats-home"
DISPLAY = ":97"

class Audacity:
    def __init__(self):
        os.makedirs(f"{HOME}/.config/audacity", exist_ok=True)
        self.xvfb = subprocess.Popen(["Xvfb", DISPLAY, "-screen", "0", "1280x800x24"],
                                     stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        time.sleep(1)
        cfg = f"{HOME}/.config/audacity/audacity.cfg"
        env = dict(os.environ, HOME=HOME, DISPLAY=DISPLAY)
        if not os.path.exists(cfg):
            subprocess.run(["audacity", "--help"], env=env, capture_output=True, timeout=30)
        s = open(cfg).read().replace("mod-script-pipe=4", "mod-script-pipe=1")
        if "ShowSplashScreen" not in s:
            s = s.replace("[GUI]\n", "[GUI]\nShowSplashScreen=0\n", 1)
        # 16-bit sample format keeps .aup3 files as small as possible
        if "SampleFormat" not in s:
            s += "\n[AudioIO]\nSampleFormat=131073\n"
        s = re.sub(r"\[ActiveProjects\].*?(?=\n\[|\Z)", "", s, flags=re.S)
        s = s.replace("TempDir=/var/tmp/audacity-root", f"TempDir={HOME}/tmp")
        os.makedirs(f"{HOME}/tmp", exist_ok=True)
        open(cfg, "w").write(s)
        for p in glob.glob("/tmp/audacity_script_pipe.*"):
            try: os.remove(p)
            except OSError: pass
        self.proc = subprocess.Popen(["audacity"], env=env,
                                     stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        uid = os.getuid()
        self.to = f"/tmp/audacity_script_pipe.to.{uid}"
        self.frm = f"/tmp/audacity_script_pipe.from.{uid}"
        for _ in range(160):
            if os.path.exists(self.to) and os.path.exists(self.frm): break
            time.sleep(0.25)
        time.sleep(4)
        self.r = os.open(self.frm, os.O_RDONLY | os.O_NONBLOCK)
        self.w = None
        for _ in range(120):
            try:
                self.w = os.fdopen(os.open(self.to, os.O_WRONLY | os.O_NONBLOCK), "w")
                break
            except OSError:
                # dismiss Automatic Crash Recovery dialog if it blocks the pipe
                subprocess.run(["xdotool", "search", "--name",
                                "Automatic Crash Recovery", "windowfocus",
                                "--sync", "key", "Escape"],
                               env=dict(os.environ, HOME=HOME, DISPLAY=DISPLAY),
                               capture_output=True)
                time.sleep(0.5)
        if self.w is None:
            raise RuntimeError("script pipe writer blocked")

    def cmd(self, c, wait=90):
        self.w.write(c + "\n"); self.w.flush()
        out = b""; end = time.time() + wait
        while time.time() < end:
            rl, _, _ = select.select([self.r], [], [], 0.3)
            if rl:
                d = os.read(self.r, 262144)
                if d:
                    out += d
                    if b"BatchCommand finished" in out:
                        time.sleep(0.2)
                        try:
                            while True:
                                d = os.read(self.r, 262144)
                                if not d: break
                                out += d
                        except BlockingIOError:
                            pass
                        break
                    end = time.time() + 3
        txt = out.decode(errors="replace").strip()
        if "BatchCommand finished" not in txt:
            raise RuntimeError(f"did not finish: {c} :: {txt[-300:]}")
        return txt

    def close(self):
        try:
            self.w.close(); os.close(self.r)
        except Exception: pass
        self.proc.terminate()
        try: self.proc.wait(timeout=10)
        except subprocess.TimeoutExpired: self.proc.kill()
        self.xvfb.terminate()

def main():
    start, end = int(sys.argv[1]), int(sys.argv[2])
    aud = Audacity()
    try:
        for i in range(start, end):
            base = f"{i:03d}"
            wav = f"{HERE}/beat-{base}/{base}.wav"
            aup = f"{HERE}/beat-{base}/{base}.aup3"
            if os.path.exists(aup) and os.path.getsize(aup) > 1000000:
                print(base, "aup3 exists, skipping", flush=True); continue
            aud.cmd(f'Import2: Filename="{wav}"')
            aud.cmd("SelectAll:")
            try:
                aud.cmd(f'SetTrack: Name="{base}"')
            except Exception as e:
                print("SetTrack note:", e)
            aud.cmd(f'SaveProject2: Filename="{aup}"')
            aud.cmd("Close:")
            size = os.path.getsize(aup)
            print(base, "aup3 bytes", size, flush=True)
    finally:
        aud.close()

if __name__ == "__main__":
    main()
