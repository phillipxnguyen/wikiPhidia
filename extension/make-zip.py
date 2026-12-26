import os, zipfile
here = os.path.dirname(os.path.abspath(__file__))
root = os.path.join(here, "..")
os.makedirs(os.path.join(root, "store"), exist_ok=True)
for out, prefix in ((os.path.join(root, "Extension.zip"), "Extension/"), (os.path.join(root, "store", "Extension-store.zip"), "")):
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        for folder, _, files in sorted(os.walk(here)):
            for name in sorted(files):
                if name == "make-zip.py" or name.startswith("."):
                    continue
                path = os.path.join(folder, name)
                info = zipfile.ZipInfo(prefix + os.path.relpath(path, here).replace(os.sep, "/"), (2024, 1, 1, 0, 0, 0))
                info.compress_type = zipfile.ZIP_DEFLATED
                info.external_attr = 0o644 << 16
                with open(path, "rb") as f:
                    z.writestr(info, f.read())
