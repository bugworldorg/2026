#!/usr/bin/env python3
"""Wrap each beat WAV in a single-track Audacity project (.aup3).
Drives Audacity 3.4.2 via mod-script-pipe under Xvfb. Douglas's newer
Audacity (.aup4) should open and convert these.
Usage: make_aup3_projects.py START END
"""
import glob, os, select, subprocess, sys, time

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
        time.sleep(1.5)
        self.r = os.open(self.frm, os.O_RDONLY | os.O_NONBLOCK)
        self.w = open(self.to, "w")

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
    os.makedirs(f"{HERE}/aup3", exist_ok=True)
    aud = Audacity()
    try:
        for i in range(start, end):
            base = f"beat-{i:03d}"
            wav = f"{HERE}/wav/{base}.wav"
            aup = f"{HERE}/aup3/{base}.aup3"
            if os.path.exists(aup): os.remove(aup)
            aud.cmd(f"Import2: Filename={wav}")
            aud.cmd("SelectAll:")
            try:
                aud.cmd(f'SetTrack: Name="{base}"')
            except Exception as e:
                print("SetTrack note:", e)
            aud.cmd(f"SaveProject2: Filename={aup}")
            aud.cmd("Close:")
            size = os.path.getsize(aup)
            print(base, "aup3 bytes", size, flush=True)
    finally:
        aud.close()

if __name__ == "__main__":
    main()
