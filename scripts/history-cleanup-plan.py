#!/usr/bin/env python3
"""Print candidate blob IDs for an isolated git-filter-repo trial."""

import argparse
from collections import defaultdict
from pathlib import PurePosixPath
import re
import subprocess


PACKAGE_ROOTS = ("node_modules/", "three/", "vendor/three/")
ASSET_ROOTS = (
    "public/models/", "public/images/", "public/textures/",
    "16x9monitor/", "16x9monitors/", "3d/", "click through tutorial/",
    "desk0/", "desks/", "gltfs/", "images/", "keyboards/", "lamps/",
    "model thumbnails/", "monitors/", "mousepads/", "mouses/",
    "roomfolder/", "rooms/", "textures/", "ultrawidemonitor/",
)
ASSET_EXTENSIONS = {".glb", ".gltf", ".bin", ".png", ".jpg", ".jpeg", ".gif", ".webp", ".ico"}
NOTICE = re.compile(r"licen[cs]e|copying|copyright|^notice|^third.party|^authors|^credits|^readme", re.I)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("repository", help="path to the isolated clone")
    parser.add_argument("release", help="ref containing the asset cleanup commit")
    parser.add_argument(
        "--drop-superseded-assets",
        action="store_true",
        help="also remove earlier bytes of asset paths still in the release",
    )
    args = parser.parse_args()

    def git(*command):
        return subprocess.check_output(["git", "-C", args.repository, *command])

    def blobs(tree):
        for entry in git("ls-tree", "-rz", tree).split(b"\0"):
            if entry:
                metadata, path = entry.split(b"\t", 1)
                _, kind, oid = metadata.decode().split()
                if kind == "blob":
                    yield oid, path.decode("utf-8", errors="surrogateescape")

    snapshot = list(blobs(args.release))
    keep_ids = {oid for oid, _ in snapshot}
    # Preserve possible drawerDesk recovery evidence in either mode.
    keep_names = {"regular_desk_1.glb"}
    if not args.drop_superseded_assets:
        keep_names.update(PurePosixPath(path).name.lower() for _, path in snapshot)

    def can_remove(path):
        name = PurePosixPath(path).name
        if NOTICE.search(name):
            return False
        if path.startswith(PACKAGE_ROOTS):
            return True
        return (
            path.lower().startswith(ASSET_ROOTS)
            and PurePosixPath(name).suffix.lower() in ASSET_EXTENSIONS
            and name.lower() not in keep_names
        )

    aliases = defaultdict(set)
    for commit in git("rev-list", "--all").decode().splitlines():
        for oid, path in blobs(commit):
            aliases[oid].add(path)

    for oid in sorted(aliases.keys() - keep_ids):
        if all(can_remove(path) for path in aliases[oid]):
            print(oid)


if __name__ == "__main__":
    main()
