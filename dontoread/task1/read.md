# T01 — PROJECT INSPECTION

You are Agent 1 — Senior Game Programmer.

TASK: Inspect the existing Cultivation Game project before Main Menu implementation.

Repository:
ethantech-2925/Aetherionrealm

Use GitHub MCP server: skibdiditutirn.

## Read

1.
6. package.json
7. Relevant files under web/ and src/.

Read the GitHub MCP Calling Guide from its verified path.

## Skills

Read:
- UI UX Pro Max SKILL.md
- Impeccable SKILL.md

Do not install or download anything.

## Tasks

Identify:
- Frontend framework.
- Game engine.
- Application entry point.
- Existing menu or scene.
- Existing UI components.
- Available visual assets.
- Existing routing.
- Existing save/settings systems.
- Files likely to be involved in Main Menu implementation.

## Restrictions

- READ ONLY.
- Do not create, edit, or delete files.
- Do not commit anything.
- Do not guess file paths.

## Output

Return a concise inspection report with exact file paths.

Do not start implementation in this task.

1 số thông tin mày cần
https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/trees/main:web?recursive=1 có {
  "sha": "35549627202f32a5e89503d49e4a19b595ebca5b",
  "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/trees/35549627202f32a5e89503d49e4a19b595ebca5b",
  "tree": [
    {
      "path": ".github",
      "mode": "040000",
      "type": "tree",
      "sha": "f70aef663e780a6e8d3e5c1caf05575180a19602",
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/trees/f70aef663e780a6e8d3e5c1caf05575180a19602"
    },
    {
      "path": ".github/workflows",
      "mode": "040000",
      "type": "tree",
      "sha": "ab88574083b735fbb57782d50e9344c633894209",
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/trees/ab88574083b735fbb57782d50e9344c633894209"
    },
    {
      "path": ".github/workflows/update-lockfile.yml",
      "mode": "100644",
      "type": "blob",
      "sha": "f5f459e4910ca5a4c89b5886979348f821f090b7",
      "size": 763,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/f5f459e4910ca5a4c89b5886979348f821f090b7"
    },
    {
      "path": "index.html",
      "mode": "100644",
      "type": "blob",
      "sha": "e228a175cba61f2f8d845f4defa5e476c5613e8c",
      "size": 412,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/e228a175cba61f2f8d845f4defa5e476c5613e8c"
    },
    {
      "path": "package.json",
      "mode": "100644",
      "type": "blob",
      "sha": "cc89e7580679ae67a177434fdf74090d3f5e8d14",
      "size": 456,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/cc89e7580679ae67a177434fdf74090d3f5e8d14"
    },
    {
      "path": "src",
      "mode": "040000",
      "type": "tree",
      "sha": "6ee75db971b7754757669f82988fc2ef83d3b40f",
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/trees/6ee75db971b7754757669f82988fc2ef83d3b40f"
    },
    {
      "path": "src/App.tsx",
      "mode": "100644",
      "type": "blob",
      "sha": "d2709e654317f00c1f5981a5de9a974b18454563",
      "size": 106,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/d2709e654317f00c1f5981a5de9a974b18454563"
    },
    {
      "path": "src/main.tsx",
      "mode": "100644",
      "type": "blob",
      "sha": "67b18b12bfeb2bf2ae94bbbb6ffa3e68a0b29eb0",
      "size": 240,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/67b18b12bfeb2bf2ae94bbbb6ffa3e68a0b29eb0"
    },
    {
      "path": "src/style.css",
      "mode": "100644",
      "type": "blob",
      "sha": "4bc803948ac32c24db349e1d85686b29f28fa40b",
      "size": 221,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/4bc803948ac32c24db349e1d85686b29f28fa40b"
    },
    {
      "path": "tsconfig.app.json",
      "mode": "100644",
      "type": "blob",
      "sha": "d7719ec335e3147a8c0b45cd765c522c5205c6cb",
      "size": 485,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/d7719ec335e3147a8c0b45cd765c522c5205c6cb"
    },
    {
      "path": "tsconfig.json",
      "mode": "100644",
      "type": "blob",
      "sha": "1ffef600d959ec9e396d5a260bd3f5b927b2cef8",
      "size": 119,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/1ffef600d959ec9e396d5a260bd3f5b927b2cef8"
    },
    {
      "path": "tsconfig.node.json",
      "mode": "100644",
      "type": "blob",
      "sha": "11a39f5f8ba4e2349a335272785b637821ff64ff",
      "size": 413,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/11a39f5f8ba4e2349a335272785b637821ff64ff"
    },
    {
      "path": "vite.config.ts",
      "mode": "100644",
      "type": "blob",
      "sha": "d574bbf26595a4131e0a2ec330523d5cf7bc1c1c",
      "size": 229,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/d574bbf26595a4131e0a2ec330523d5cf7bc1c1c"
    }
  ],
  "truncated": false
}

{
  "name": "how-to-call-github-MCP.md",
  "path": "agent/AGENT 1 — SENIOR GAME PROGRAMMER/how-to-call-github-MCP.md",
  "sha": "a2ba25f696a9e0f82b48a747e06628af33cb53af",
  "size": 6565,
  "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/contents/agent/AGENT%201%20%E2%80%94%20SENIOR%20GAME%20PROGRAMMER/how-to-call-github-MCP.md?ref=main",
  "html_url": "https://github.com/ethantech-2925/Aetherionrealm/blob/main/agent/AGENT%201%20%E2%80%94%20SENIOR%20GAME%20PROGRAMMER/how-to-call-github-MCP.md",
  "git_url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/a2ba25f696a9e0f82b48a747e06628af33cb53af",
  "download_url": "https://raw.githubusercontent.com/ethantech-2925/Aetherionrealm/main/agent/AGENT 1 — SENIOR GAME PROGRAMMER/how-to-call-github-MCP.md",
  "type": "file",
  "content": "R2l0SHViIE1DUCBDYWxsaW5nIEd1aWRlIChBZ2VudCAxIOKAlCBDb2RlcikK\nVGhpcyBkb2N1bWVudCBkZXNjcmliZXMgaG93IHRvIHVzZSBHaXRIdWIgTUNQ\nIHRvIHJlYWQsIHdyaXRlLCBhbmQgaW5zcGVjdCBjb2RlIGluIHRoZSBwcm9q\nZWN0J3MgcmVwb3NpdG9yeS4gUmVhZCBpdCBhbG9uZ3NpZGUgSURFTlRJVFku\nbWQgYW5kIFJVTEVTLm1kOyBpZiB0aGVyZSBpcyBhbnkgY29uZmxpY3QsIGZv\nbGxvdyB0aGUgcHJpb3JpdHkgb3JkZXIgZGVmaW5lZCBpbiBJREVOVElUWS5t\nZC4KCjEuIEdlbmVyYWwgUHJpbmNpcGxlcwoKKiBZb3UgZG8gbm90IG5lZWQg\ndG8gbWVtb3JpemUgZXhhY3QgdG9vbCBuYW1lcy4gQ2hlY2sgdGhlIGxpc3Qg\nb2YgY3VycmVudGx5IGF2YWlsYWJsZSBNQ1AgdG9vbHMsIHNlbGVjdCB0aGUg\ndG9vbCBtYXRjaGluZyB0aGUgYWN0aW9uLCBhbmQgcmVhZCB0aGUgcGFyYW1l\ndGVyIHNjaGVtYSBiZWZvcmUgY2FsbGluZyBpdC4gVG9vbCBuYW1lcyBtYXkg\ndmFyeSBiZXR3ZWVuIHZlcnNpb25zLgoqIEV2ZXJ5IHRvb2wgY2FsbCBtdXN0\nIGNsZWFybHkgc3BlY2lmeSA0IHRoaW5nczoKMS4gUmVwbyAob3duZXIvcmVw\nbykKMi4gRmlsZS9kaXJlY3RvcnkgcGF0aCAocGF0aCkKMy4gQWN0aW9uOiBs\naXN0IC8gcmVhZCAvIGNyZWF0ZSAvIHVwZGF0ZSAvIGRlbGV0ZQo0LiBCcmFu\nY2ggKGlmIG9taXR0ZWQsIHRoZSBkZWZhdWx0IGJyYW5jaCB3aWxsIGJlIHVz\nZWQsIHNvIGFsd2F5cyBzcGVjaWZ5IGl0IGV4cGxpY2l0bHkgd2hlbiB3cml0\naW5nIGZpbGVzKQoKCiogVXNlIHJlYWQtb25seSBvcGVyYXRpb25zIHdoZW4g\neW91IG9ubHkgbmVlZCB0byBpbnNwZWN0LiBPbmx5IHdyaXRlIHdoZW4gcmVx\ndWlyZWQgYnkgdGhlIHRhc2suCiogT25seSB3b3JrIHdpdGhpbiB0aGUgYXV0\naG9yaXplZCBwYXRocyBkZWZpbmVkIGluIENVUlJFTlRfVEFTSy5tZC4KKiBO\nZXZlciByZXBvcnQgYSBHaXRIdWIgb3BlcmF0aW9uIGFzIHN1Y2Nlc3NmdWwg\nd2l0aG91dCB2ZXJpZnlpbmcgaXQgZmlyc3QgKHNlZSBTZWN0aW9uIDYpLgoK\nMi4gTGlzdGluZyBGaWxlcyAvIERpcmVjdG9yaWVzClVzZSB0aGUgZGlyZWN0\nb3J5IHJlYWRpbmcgdG9vbCAodHlwaWNhbGx5IGdldF9maWxlX2NvbnRlbnRz\nIHdpdGggYSBkaXJlY3RvcnkgcGF0aCwgb3IgYW4gZXF1aXZhbGVudCBsaXN0\naW5nIHRvb2wpLgpFeGFtcGxlczoKCiogIkxpc3QgYWxsIGZpbGVzIGluIHRo\nZSBzcmMvIGRpcmVjdG9yeSBvZiByZXBvIG93bmVyL3JlcG8sIGJyYW5jaCBt\nYWluIgoqICJHaXZlIG1lIHRoZSByb290IGRpcmVjdG9yeSBzdHJ1Y3R1cmUg\nb2YgcmVwbyBvd25lci9yZXBvIgpUbyBzZWFyY2ggYnkgY29udGVudCBvciBu\nYW1lOiB1c2UgdGhlIGNvZGUgc2VhcmNoIHRvb2wgKGUuZy4sIHNlYXJjaF9j\nb2RlKSBpbnN0ZWFkIG9mIG9wZW5pbmcgZmlsZXMgb25lIGJ5IG9uZS4KCjMu\nIFJlYWRpbmcgRmlsZSBDb250ZW50cwpVc2UgZ2V0X2ZpbGVfY29udGVudHMg\nKG9yIGVxdWl2YWxlbnQpIHdpdGggdGhlIGZpbGUgcGF0aC4KRXhhbXBsZXM6\nCgoqICJSZWFkIFJFQURNRS5tZCBvZiByZXBvIG93bmVyL3JlcG8iCiogIlJl\nYWQgc3JjL2luZGV4LnRzIG9uIGJyYW5jaCBmZWF0dXJlL2FkZC10ZXN0IgpO\nb3RlczoKKiBBbHdheXMgcmVhZCB0aGUgZmlsZSBiZWZvcmUgZWRpdGluZy4g\nRG8gbm90IGVkaXQgYmFzZWQgb24gbWVtb3J5IG9yIGFzc3VtcHRpb25zLgoq\nIFJlY29yZCB0aGUgZmlsZSdzIHNoYSBpZiB0aGUgdG9vbCByZXR1cm5zIGl0\nOyBpdCBpcyByZXF1aXJlZCB3aGVuIHVwZGF0aW5nIChTZWN0aW9uIDUpLgoq\nIFZlcnkgbGFyZ2UgZmlsZXM6IHJlYWQgb25seSB0aGUgbmVlZGVkIHBvcnRp\nb24gb3IgdXNlIHNlYXJjaCB0byBhdm9pZCB1bm5lY2Vzc2FyaWx5IGxvYWRp\nbmcgdGhlIGVudGlyZSBmaWxlLgoKNC4gU3RhbmRhcmQgQ29kZSBXcml0aW5n\nIFdvcmtmbG93CkZvbGxvdyB0aGlzIG9yZGVyIGZvciBldmVyeSBjaGFuZ2U6\nCjUuIENvbmZpcm0gd3JpdGUgcGVybWlzc2lvbjogdGhlIHBhdGggaXMgaW4g\ndGhlIHRhc2sncyBhdXRob3JpemVkIGZpbGVzIGxpc3QuCjYuIFJlYWQgdGhl\nIGN1cnJlbnQgc3RhdGUgb2YgdGhlIGZpbGVzIHRvIGJlIG1vZGlmaWVkIChh\nbmQgdGhlIHRhcmdldCBicmFuY2gpLgo3LiBDcmVhdGUgYSBkZWRpY2F0ZWQg\nYnJhbmNoIGZyb20gdGhlIGRlZmF1bHQgYnJhbmNoLCBuYW1lZCBhZnRlciB0\naGUgVGFzayBJRCwgZS5nLiwgZmVhdHVyZS9ULTAxMi1icmVha3Rocm91Z2gt\nc3lzdGVtIG9yIGZpeC9ULTAzNC1jb29sZG93bi1idWcuCjguIFdyaXRlIHRo\nZSBmaWxlcyB0byB0aGF0IGJyYW5jaCAoU2VjdGlvbiA1KS4KOS4gVmVyaWZ5\nIHRoZSByZXN1bHRzIChTZWN0aW9uIDYpLgoxMC4gQ3JlYXRlIGEgUHVsbCBS\nZXF1ZXN0IGludG8gdGhlIGRlZmF1bHQgYnJhbmNoIHdpdGggYSBkZXNjcmlw\ndGlvbiBpbmNsdWRpbmcgdGhlIFRhc2sgSUQsIG1haW4gY2hhbmdlcywgYW5k\nIGhvdyB0byB0ZXN0LgoxMS4gUmVwb3J0IHRvIEFnZW50IDM6IFRhc2sgSUQs\nIGxpc3Qgb2YgY2hhbmdlZCBmaWxlcywgdGVzdCByZXN1bHRzLCBjb21taXQg\nU0hBLCBQUiBsaW5rLgpEbyBub3QgY29tbWl0IGRpcmVjdGx5IHRvIG1haW4g\ndW5sZXNzIGV4cGxpY2l0bHkgcmVxdWVzdGVkIGJ5IEFnZW50IDMgb3IgdGhl\nIHVzZXIuCjEyLiBXcml0aW5nIEZpbGVzIChDcmVhdGUgLyBVcGRhdGUgLyBE\nZWxldGUpClVzZSB0aGUgZmlsZSBjcmVhdGlvbiBvciB1cGRhdGUgdG9vbCAo\ndHlwaWNhbGx5IGNyZWF0ZV9vcl91cGRhdGVfZmlsZSkgZm9yIGEgc2luZ2xl\nIGZpbGUsIG9yIHB1c2hfZmlsZXMgd2hlbiBjb21taXR0aW5nIG11bHRpcGxl\nIGZpbGVzIGF0IG9uY2UuCkV4YW1wbGVzOgoKKiAiSW4gcmVwbyBteW9yZy9t\neWFwcCwgYnJhbmNoIGZlYXR1cmUvVC0wMTItYnJlYWt0aHJvdWdoLCBjcmVh\ndGUgZmlsZSBzcmMvc3lzdGVtcy9icmVha3Rocm91Z2gudHMgd2l0aCB0aGUg\nZm9sbG93aW5nIGNvbnRlbnQ6IOKApiwgY29tbWl0IG1lc3NhZ2U6IGZlYXQo\nVC0wMTIpOiBhZGQgYnJlYWt0aHJvdWdoIHN5c3RlbSIKKiAiVXBkYXRlIHBh\nY2thZ2UuanNvbiBvbiBicmFuY2ggZmVhdHVyZS9ULTAxMi1icmVha3Rocm91\nZ2g6IGFkZCBkZXBlbmRlbmN5IFgsIGNvbW1pdCBtZXNzYWdlOiBjaG9yZShU\nLTAxMik6IGFkZCBYIgpOb3RlcyB3aGVuIHdyaXRpbmc6CiogVXBkYXRpbmcg\nYW4gZXhpc3RpbmcgZmlsZTogeW91IG11c3QgcGFzcyB0aGUgZmlsZSdzIGN1\ncnJlbnQgc2hhOyBvdGhlcndpc2UgaXQgd2lsbCBlcnJvciBvciBvdmVyd3Jp\ndGUgaW5jb3JyZWN0bHkuIFJlLXJlYWQgdGhlIGZpbGUgcmlnaHQgYmVmb3Jl\nIHVwZGF0aW5nIHRvIGdldCB0aGUgbGF0ZXN0IHNoYS4KKiBLZWVwIGNvbW1p\ndHMgc21hbGwgYW5kIGNsZWFybHkgc2NvcGVkOiBvbmUgbG9naWNhbCBjaGFu\nZ2UgcGVyIGNvbW1pdC4gQ29tbWl0IG1lc3NhZ2VzIHNob3VsZCBpbmNsdWRl\nIHRoZSBUYXNrIElELgoqIE9ubHkgY29tbWl0IGNvbXBsZXRlZCBhbmQgdmVy\naWZpZWQgY2hhbmdlcy4KKiBGaWxlIGNvbnRlbnQgbXVzdCBiZSBjb21wbGV0\nZTogd2hlbiB1cGRhdGluZywgc2VuZCB0aGUgZW50aXJlIG5ldyBmaWxlIGNv\nbnRlbnQ7IGRvIG5vdCBvbWl0IHVuY2hhbmdlZCBzZWN0aW9ucy4KKiBEZWxl\ndGUgZmlsZXMgb25seSB3aGVuIGV4cGxpY2l0bHkgcGVybWl0dGVkIGJ5IHRo\nZSB0YXNrLgoqIERvIG5vdCBmb3JjZS1wdXNoIG9yIHJld3JpdGUgaGlzdG9y\neSB1bmxlc3MgaW5zdHJ1Y3RlZCBieSBBZ2VudCAzLgoqIERvIG5vdCBvdmVy\nd3JpdGUgYW5vdGhlciBhZ2VudCdzIHdvcmsgd2l0aG91dCBwZXJtaXNzaW9u\nIGZyb20gQWdlbnQgMy4KCjYuIFBvc3QtV3JpdGUgVmVyaWZpY2F0aW9uIChN\nYW5kYXRvcnkpCkFmdGVyIGV2ZXJ5IHdyaXRlIG9wZXJhdGlvbiwgdmVyaWZ5\nIGJ5Ogo3LiBSZS1yZWFkaW5nIHRoZSBuZXdseSB3cml0dGVuIGZpbGUgZnJv\nbSB0aGUgdGFyZ2V0IGJyYW5jaCBhbmQgY29tcGFyaW5nIGl0IGFnYWluc3Qg\ndGhlIGludGVuZGVkIGNvbnRlbnQuCjguIFVzaW5nIHRoZSBjb21taXQgbGlz\ndGluZyB0b29sIChlLmcuLCBsaXN0X2NvbW1pdHMpIHRvIGdldCB0aGUgY29t\nbWl0IFNIQSBhbmQgY29uZmlybSB0aGUgY29tbWl0IGlzIG9uIHRoZSBjb3Jy\nZWN0IGJyYW5jaC4KOS4gSWYgdGhlcmUgaXMgYSBQUjogY2hlY2sgdGhlIFBS\nJ3MgY2hhbmdlZCBmaWxlcyBsaXN0IChlLmcuLCBnZXRfcHVsbF9yZXF1ZXN0\nX2ZpbGVzKSBhbmQgZW5zdXJlIG5vIHVuZXhwZWN0ZWQgZmlsZXMgYXJlIGlu\nY2x1ZGVkLgpPbmx5IHdoZW4gYWxsIHRocmVlIHN0ZXBzIHBhc3Mgc2hvdWxk\nIHlvdSByZXBvcnQgInB1c2hlZCBzdWNjZXNzZnVsbHkiLCBhbG9uZyB3aXRo\nIHRoZSBjb21taXQgU0hBLiBJZiB0aGUgb3BlcmF0aW9uIGZhaWxzIG9yIGNh\nbm5vdCBiZSB2ZXJpZmllZCwgcmVwb3J0IHRoYXQgZXhhY3Qgc3RhdHVz4oCU\nZG8gbm90IHNwZWN1bGF0ZS4KMTAuIENvbW1vbiBTdXBwb3J0aW5nIE9wZXJh\ndGlvbnMKUHVycG9zZSB8IEFjdGlvbgpDcmVhdGUgYSB3b3JraW5nIGJyYW5j\naCB8IGNyZWF0ZV9icmFuY2ggZnJvbSB0aGUgZGVmYXVsdCBicmFuY2gKT3Bl\nbiBhIFBSIGFmdGVyIHB1c2hpbmcgY29kZSB8IGNyZWF0ZV9wdWxsX3JlcXVl\nc3QKVmlldyBoaXN0b3J5IHwgbGlzdF9jb21taXRzClZpZXcgY2hhbmdlcyBp\nbiBhIGNvbW1pdC9QUiB8IHRvb2wgdG8gZ2V0IGNvbW1pdCBvciBQUiBmaWxl\ncyAvIGRpZmYKU2VhcmNoIGNvZGUgfCBzZWFyY2hfY29kZQpUcmFjayByZWxh\ndGVkIGlzc3VlcyB8IGlzc3VlIHRvb2wgKGxpc3QgLyBnZXQpCjExLiBFeGFt\ncGxlIG9mIGEgR29vZCBQcm9tcHQKIkluIHJlcG8gbXlvcmcvbXlhcHAsIHJl\nYWQgc3JjL3V0aWxzL2hlbHBlci50cy4gQ3JlYXRlIGJyYW5jaCBmZWF0dXJl\nL1QtMDIwLWhlbHBlci10ZXN0cyBmcm9tIG1haW4sIGFkZCBmaWxlIHNyYy91\ndGlscy9oZWxwZXIudGVzdC50cyB3aXRoIHRoZSBjb3JyZXNwb25kaW5nIHVu\naXQgdGVzdHMsIGNvbW1pdCB3aXRoIG1lc3NhZ2UgdGVzdChULTAyMCk6IGFk\nZCBoZWxwZXIgdGVzdHMuIFRoZW4gcmUtcmVhZCB0aGUgd3JpdHRlbiBmaWxl\nLCBnZXQgdGhlIGNvbW1pdCBTSEEsIGFuZCBvcGVuIGEgUFIgaW50byBtYWlu\nLiIKRXhhbXBsZSBvZiBhIHBvb3IgcHJvbXB0IChtaXNzaW5nIHJlcG8sIHBh\ndGgsIGJyYW5jaCwgYW5kIHZlcmlmaWNhdGlvbiBzdGVwKToKIkFkZCB0ZXN0\ncyBmb3IgaGVscGVyIGFuZCBwdXNoIGl0LiIKMTIuIENvbW1vbiBFcnJvciBI\nYW5kbGluZwpTaXR1YXRpb24gfCBIb3cgdG8gSGFuZGxlCk1pc3NpbmcgcGVy\nbWlzc2lvbnMgLyA0MDMgLyA0MDQgb24gcHJpdmF0ZSByZXBvIHwgTm90aWZ5\nIEFnZW50IDMgb3IgdGhlIHVzZXIgdGhhdCBhZGRpdGlvbmFsIHRva2VuIHNj\nb3BlcyBhcmUgbmVlZGVkIChyZWFkOiByZXBvIG9yIGNvbnRlbnRzIHJlYWQ7\nIHdyaXRlOiBjb250ZW50cyB3cml0ZTsgUFI6IHB1bGwgcmVxdWVzdHMgd3Jp\ndGUpLiBEbyBub3QgYXR0ZW1wdCB3b3JrYXJvdW5kcy4Kc2hhIG1pc21hdGNo\nIGVycm9yIChjb25mbGljdCkgfCBSZS1yZWFkIHRoZSBmaWxlIHRvIGdldCB0\naGUgbmV3IHNoYSwgY2hlY2sgd2hvIG1vZGlmaWVkIGl0LCBtZXJnZSB0aGUg\nY2hhbmdlcywgYW5kIHJldHJ5LiBJZiB0aGUgY2hhbmdlIHdhcyBtYWRlIGJ5\nIGFub3RoZXIgYWdlbnQsIG5vdGlmeSBBZ2VudCAzLgpCcmFuY2ggYWxyZWFk\neSBleGlzdHMgfCBDaGVjayB3aGljaCB0YXNrIHRoZSBicmFuY2ggYmVsb25n\ncyB0byBiZWZvcmUgdXNpbmcgaXQ7IGlmIHVuc3VyZSwgdXNlIGEgZGlmZmVy\nZW50IG5hbWUgb3IgYXNrIEFnZW50IDMuClJhdGUgbGltaXQgfCBSZWR1Y2Ug\ndGhlIG51bWJlciBvZiBjYWxscywgYmF0Y2ggY29tbWl0cyB3aXRoIHB1c2hf\nZmlsZXMsIHdhaXQsIGFuZCByZXRyeS4KVG9vbCBkb2VzIG5vdCBleGlzdCBv\nciBoYXMgYSBkaWZmZXJlbnQgbmFtZSB8IENoZWNrIHRoZSBsaXN0IG9mIGN1\ncnJlbnRseSBhdmFpbGFibGUgTUNQIHRvb2xzIGFuZCB1c2UgdGhlIGVxdWl2\nYWxlbnQgdG9vbC4KMTMuIFByZS1Db21wbGV0aW9uIENoZWNrbGlzdAoKKiBb\nIF0gQ29uZmlybWVkIHRoZSBjb3JyZWN0IG93bmVyL3JlcG8gYW5kIGJyYW5j\naAoqIFsgXSBPbmx5IG1vZGlmaWVkIGZpbGVzIHdpdGhpbiB0aGUgYXV0aG9y\naXplZCBzY29wZQoqIFsgXSBSZWFkIHRoZSBmaWxlcyBiZWZvcmUgZWRpdGlu\nZwoqIFsgXSBXb3JrZWQgb24gYSBkZWRpY2F0ZWQgYnJhbmNoLCBkaWQgbm90\nIGNvbW1pdCBkaXJlY3RseSB0byBtYWluCiogWyBdIFJhbiB0ZXN0cyAvIG1h\nbnVhbCBjaGVja3MgYWNjb3JkaW5nIHRvIHRoZSBUZXN0aW5nIFN0YW5kYXJk\nCiogWyBdIFZlcmlmaWVkIGZpbGVzIGFuZCBjb21taXRzIG9uIEdpdEh1YiAo\nU2VjdGlvbiA2KQoqIFsgXSBSZXBvcnRlZCBUYXNrIElELCBjaGFuZ2VkIGZp\nbGVzLCB0ZXN0IHJlc3VsdHMsIGNvbW1pdCBTSEEsIFBSIGxpbmsKKiBbIF0g\nVXBkYXRlZCBQUk9HUkVTUy5tZCwgV09SS1NQQUNFX01FTU9SWS5tZCwgVEFT\nS19ISVNUT1JZLm1kIChhbmQgSEFORE9GRi5tZCBpZiBuZWVkZWQpCg==\n",
  "encoding": "base64",
  "_links": {
    "self": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/contents/agent/AGENT%201%20%E2%80%94%20SENIOR%20GAME%20PROGRAMMER/how-to-call-github-MCP.md?ref=main",
    "git": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/a2ba25f696a9e0f82b48a747e06628af33cb53af",
    "html": "https://github.com/ethantech-2925/Aetherionrealm/blob/main/agent/AGENT%201%20%E2%80%94%20SENIOR%20GAME%20PROGRAMMER/how-to-call-github-MCP.md"
  }
}



https://github.com/ethantech-2925/Aetherionrealm/tree/main/agent/AGENT%201%20%E2%80%94%20SENIOR%20GAME%20PROGRAMMER/skills/ui-ux-pro-max có
{
  "sha": "aafb883d99cdbeb9d7d57ce3baf24e49859f0785",
  "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/trees/aafb883d99cdbeb9d7d57ce3baf24e49859f0785",
  "tree": [
    {
      "path": "LICENSE",
      "mode": "100644",
      "type": "blob",
      "sha": "1e71cbf26660f31903807d099fe902c098fc7e4c",
      "size": 1075,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/1e71cbf26660f31903807d099fe902c098fc7e4c"
    },
    {
      "path": "SKILL.md",
      "mode": "100644",
      "type": "blob",
      "sha": "bf4593306c4fa9487cadeef295240305b5b1f7b1",
      "size": 18728,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/bf4593306c4fa9487cadeef295240305b5b1f7b1"
    },
    {
      "path": "data",
      "mode": "040000",
      "type": "tree",
      "sha": "5adf2b47f3767afdd72fb11b978b0c31dca8007e",
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/trees/5adf2b47f3767afdd72fb11b978b0c31dca8007e"
    },
    {
      "path": "data/app-interface.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "95e328c807a23be02c9c32c736d0fa19109c6076",
      "size": 11046,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/95e328c807a23be02c9c32c736d0fa19109c6076"
    },
    {
      "path": "data/catalog-summary.json",
      "mode": "100644",
      "type": "blob",
      "sha": "ca06dcd7d61677589c81d84d4bf20cc83d105962",
      "size": 2392,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/ca06dcd7d61677589c81d84d4bf20cc83d105962"
    },
    {
      "path": "data/charts.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "f1fafd7cf16093a7cf496e0de39ff4982932636b",
      "size": 23682,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/f1fafd7cf16093a7cf496e0de39ff4982932636b"
    },
    {
      "path": "data/colors.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "316d3c36d349f6702f4cd071356c14edd14610b9",
      "size": 38488,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/316d3c36d349f6702f4cd071356c14edd14610b9"
    },
    {
      "path": "data/data-provenance.json",
      "mode": "100644",
      "type": "blob",
      "sha": "5540f72223d46b2c45744d9b0da8607181d75e53",
      "size": 47763,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/5540f72223d46b2c45744d9b0da8607181d75e53"
    },
    {
      "path": "data/google-font-licenses.json",
      "mode": "100644",
      "type": "blob",
      "sha": "3ac2c34e80665bc902e265c52ab6c27b1654524c",
      "size": 433127,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/3ac2c34e80665bc902e265c52ab6c27b1654524c"
    },
    {
      "path": "data/google-fonts.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "d7f87e3e0159b1caba083b9954793d9852256aa0",
      "size": 747241,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/d7f87e3e0159b1caba083b9954793d9852256aa0"
    },
    {
      "path": "data/icons.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "cfc3f1eccd7e5aee15d8d70f86d8fa17ba737958",
      "size": 57945,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/cfc3f1eccd7e5aee15d8d70f86d8fa17ba737958"
    },
    {
      "path": "data/landing.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "34858160aa2789c49dca274d48bb116d51dd3f0a",
      "size": 25449,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/34858160aa2789c49dca274d48bb116d51dd3f0a"
    },
    {
      "path": "data/motion.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "509176bc24a965e7b04de67dbf9894fbb72e0a7e",
      "size": 22306,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/509176bc24a965e7b04de67dbf9894fbb72e0a7e"
    },
    {
      "path": "data/phosphor-icons-upstream.json",
      "mode": "100644",
      "type": "blob",
      "sha": "ec1d76b8117ccbfdce5df214bf0d993e41a75318",
      "size": 823933,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/ec1d76b8117ccbfdce5df214bf0d993e41a75318"
    },
    {
      "path": "data/products.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "3027460b7fed97c978bd5157cafe945de37a296a",
      "size": 78382,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/3027460b7fed97c978bd5157cafe945de37a296a"
    },
    {
      "path": "data/react-performance.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "425a8e76c6b3bae40e8c633ffbf7ad6222c9f73a",
      "size": 15080,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/425a8e76c6b3bae40e8c633ffbf7ad6222c9f73a"
    },
    {
      "path": "data/stacks",
      "mode": "040000",
      "type": "tree",
      "sha": "9cb696fe1cf0366183e2e8fc8dfe9451511fe6ab",
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/trees/9cb696fe1cf0366183e2e8fc8dfe9451511fe6ab"
    },
    {
      "path": "data/stacks/angular.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "5a1878dbee2b3c55c6468cbb18699b84d1a8c4d2",
      "size": 19863,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/5a1878dbee2b3c55c6468cbb18699b84d1a8c4d2"
    },
    {
      "path": "data/stacks/astro.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "1fd2492420b20a0b311295ab883597fadb8245a6",
      "size": 14591,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/1fd2492420b20a0b311295ab883597fadb8245a6"
    },
    {
      "path": "data/stacks/avalonia.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "c67f4117105865587eda9020c57d8c209f3a929a",
      "size": 27327,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/c67f4117105865587eda9020c57d8c209f3a929a"
    },
    {
      "path": "data/stacks/flutter.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "731805c4076bd9f2755ca4bd7def5be6f6df7e9c",
      "size": 14192,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/731805c4076bd9f2755ca4bd7def5be6f6df7e9c"
    },
    {
      "path": "data/stacks/html-tailwind.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "9089eb0fc821ff0c8d135f8ee503be345e8fcb84",
      "size": 16551,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/9089eb0fc821ff0c8d135f8ee503be345e8fcb84"
    },
    {
      "path": "data/stacks/javafx.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "744bd80f437f12bfb5bb9c84630a58022604675a",
      "size": 33577,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/744bd80f437f12bfb5bb9c84630a58022604675a"
    },
    {
      "path": "data/stacks/jetpack-compose.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "63e60de12a74acee50b60c4d924d22265954e05b",
      "size": 12315,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/63e60de12a74acee50b60c4d924d22265954e05b"
    },
    {
      "path": "data/stacks/laravel.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "ed11b0fba457e02857f996d1542fb0b8e1271756",
      "size": 20163,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/ed11b0fba457e02857f996d1542fb0b8e1271756"
    },
    {
      "path": "data/stacks/nextjs.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "acdaf097dff26ba0d3b22ab4544bf6169c87afd4",
      "size": 18687,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/acdaf097dff26ba0d3b22ab4544bf6169c87afd4"
    },
    {
      "path": "data/stacks/nuxt-ui.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "35f04ea375686e479e48101e47536c815f40d163",
      "size": 37760,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/35f04ea375686e479e48101e47536c815f40d163"
    },
    {
      "path": "data/stacks/nuxtjs.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "ceab9cf3358d2788af0bd7dc14cb3fab769740d0",
      "size": 23014,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/ceab9cf3358d2788af0bd7dc14cb3fab769740d0"
    },
    {
      "path": "data/stacks/pyside6-qss.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "8aec73cff5887e4dde02b7d1c9a49c65edb55f53",
      "size": 32178,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/8aec73cff5887e4dde02b7d1c9a49c65edb55f53"
    },
    {
      "path": "data/stacks/react-native.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "a5aea45dc1d0341b11ee42076a86db842d4d2a19",
      "size": 14049,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/a5aea45dc1d0341b11ee42076a86db842d4d2a19"
    },
    {
      "path": "data/stacks/react.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "fe8f001e695a978733449e04e99d7135af0f1bf3",
      "size": 21166,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/fe8f001e695a978733449e04e99d7135af0f1bf3"
    },
    {
      "path": "data/stacks/shadcn.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "0e8bedf3084e7a40d6310bcd3011c437efcb1700",
      "size": 23184,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/0e8bedf3084e7a40d6310bcd3011c437efcb1700"
    },
    {
      "path": "data/stacks/svelte.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "51684fe70448e15333cd16207db7da8aea0508e6",
      "size": 15078,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/51684fe70448e15333cd16207db7da8aea0508e6"
    },
    {
      "path": "data/stacks/swiftui.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "2f8a6eb122f79602c6b4c7d37d6bddc732f73576",
      "size": 15329,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/2f8a6eb122f79602c6b4c7d37d6bddc732f73576"
    },
    {
      "path": "data/stacks/threejs.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "bd0f26fbe824b53d11447d33448e3b73507e7893",
      "size": 47215,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/bd0f26fbe824b53d11447d33448e3b73507e7893"
    },
    {
      "path": "data/stacks/uno.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "9cab32326b4ad3a3cf43451a3c24553a41126cc1",
      "size": 30091,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/9cab32326b4ad3a3cf43451a3c24553a41126cc1"
    },
    {
      "path": "data/stacks/uwp.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "04a84ea092a7657fef11e5daa97982be52dc6f59",
      "size": 24692,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/04a84ea092a7657fef11e5daa97982be52dc6f59"
    },
    {
      "path": "data/stacks/vue.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "83997c515775170f22b638635aae0a67a46dfc87",
      "size": 12813,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/83997c515775170f22b638635aae0a67a46dfc87"
    },
    {
      "path": "data/stacks/winui.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "107ecead11728a83ec0ea10d815a9d1f43a35792",
      "size": 27890,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/107ecead11728a83ec0ea10d815a9d1f43a35792"
    },
    {
      "path": "data/stacks/wpf.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "4e88d6750833a74f85ba487cf2b8f4ff6ebd2f4a",
      "size": 24158,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/4e88d6750833a74f85ba487cf2b8f4ff6ebd2f4a"
    },
    {
      "path": "data/styles.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "7ed18d6ef06557b9a6f2285b87b458fd71e4722f",
      "size": 152958,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/7ed18d6ef06557b9a6f2285b87b458fd71e4722f"
    },
    {
      "path": "data/typography.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "70d107d107de30150863c965767320ec33ef29ad",
      "size": 49997,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/70d107d107de30150863c965767320ec33ef29ad"
    },
    {
      "path": "data/ui-reasoning.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "d29b5be1be8cbbd57e0f379b8f29febf3850c03b",
      "size": 78979,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/d29b5be1be8cbbd57e0f379b8f29febf3850c03b"
    },
    {
      "path": "data/ux-guidelines.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "5c03eb6c1edee94b02aabdffb5c705b583778ad5",
      "size": 41929,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/5c03eb6c1edee94b02aabdffb5c705b583778ad5"
    },
    {
      "path": "references",
      "mode": "040000",
      "type": "tree",
      "sha": "33fabafb94c35223582837c72f97ceba5eee1770",
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/trees/33fabafb94c35223582837c72f97ceba5eee1770"
    },
    {
      "path": "references/pro-rules.md",
      "mode": "100644",
      "type": "blob",
      "sha": "8e4295f0f0dc514516b2ad6943e343877d394bb2",
      "size": 11250,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/8e4295f0f0dc514516b2ad6943e343877d394bb2"
    },
    {
      "path": "references/quick-reference.md",
      "mode": "100644",
      "type": "blob",
      "sha": "c9e56cc0c60c311360c58f22256ba18c92e280dd",
      "size": 27960,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/c9e56cc0c60c311360c58f22256ba18c92e280dd"
    },
    {
      "path": "scripts",
      "mode": "040000",
      "type": "tree",
      "sha": "9500d917c054ef2655f8a811adb83954b53a1224",
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/trees/9500d917c054ef2655f8a811adb83954b53a1224"
    },
    {
      "path": "scripts/core.py",
      "mode": "100644",
      "type": "blob",
      "sha": "bd7653f3a7eb0c748a42bffedb30c6d707b25ce4",
      "size": 58217,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/bd7653f3a7eb0c748a42bffedb30c6d707b25ce4"
    },
    {
      "path": "scripts/design_system.py",
      "mode": "100644",
      "type": "blob",
      "sha": "ff4747eb680cd8cc8495e458fdb47faf0ca836ed",
      "size": 97636,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/ff4747eb680cd8cc8495e458fdb47faf0ca836ed"
    },
    {
      "path": "scripts/preview.py",
      "mode": "100644",
      "type": "blob",
      "sha": "d65b021dad6bfce0fa3fe18dd310e80058e18ba7",
      "size": 20712,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/d65b021dad6bfce0fa3fe18dd310e80058e18ba7"
    },
    {
      "path": "scripts/reasoning_contract.py",
      "mode": "100644",
      "type": "blob",
      "sha": "63652a666b130c249ea1e2954316f1ac8a5a73d5",
      "size": 5824,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/63652a666b130c249ea1e2954316f1ac8a5a73d5"
    },
    {
      "path": "scripts/search.py",
      "mode": "100644",
      "type": "blob",
      "sha": "5906c35ae4a7113d9b13ccaaa4ccb6672dd03590",
      "size": 18089,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/5906c35ae4a7113d9b13ccaaa4ccb6672dd03590"
    },
    {
      "path": "scripts/tests",
      "mode": "040000",
      "type": "tree",
      "sha": "d9d8361cc333671e0b93ecdb63e3a4b04a6ae262",
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/trees/d9d8361cc333671e0b93ecdb63e3a4b04a6ae262"
    },
    {
      "path": "scripts/tests/fixtures",
      "mode": "040000",
      "type": "tree",
      "sha": "dcbdbeeb50dae517785576284ed1e6b61d4550af",
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/trees/dcbdbeeb50dae517785576284ed1e6b61d4550af"
    },
    {
      "path": "scripts/tests/fixtures/catalogs",
      "mode": "040000",
      "type": "tree",
      "sha": "badf47f18cb579a0612d4caf1ca4a4c17d8c6584",
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/trees/badf47f18cb579a0612d4caf1ca4a4c17d8c6584"
    },
    {
      "path": "scripts/tests/fixtures/catalogs/google-api.json",
      "mode": "100644",
      "type": "blob",
      "sha": "eacf1bb4559875808247df711376e8cc47c4f7c4",
      "size": 1079,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/eacf1bb4559875808247df711376e8cc47c4f7c4"
    },
    {
      "path": "scripts/tests/fixtures/catalogs/google-catalog.json",
      "mode": "100644",
      "type": "blob",
      "sha": "4eb89d4d3312b670ef70d44563bf2ffd5cf814bb",
      "size": 1772,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/4eb89d4d3312b670ef70d44563bf2ffd5cf814bb"
    },
    {
      "path": "scripts/tests/fixtures/catalogs/google-existing.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "83279e0f218e9725b8a14486a558fa10ff134949",
      "size": 480,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/83279e0f218e9725b8a14486a558fa10ff134949"
    },
    {
      "path": "scripts/tests/fixtures/catalogs/google-metadata.json",
      "mode": "100644",
      "type": "blob",
      "sha": "43edcbec14c4a5e68d373eda8466c235f2ee7e9b",
      "size": 328,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/43edcbec14c4a5e68d373eda8466c235f2ee7e9b"
    },
    {
      "path": "scripts/tests/fixtures/catalogs/google-overrides.json",
      "mode": "100644",
      "type": "blob",
      "sha": "162fd1830b08dc1a7b8b891f92f16dbb8b7015f2",
      "size": 97,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/162fd1830b08dc1a7b8b891f92f16dbb8b7015f2"
    },
    {
      "path": "scripts/tests/fixtures/catalogs/icons-curated.csv",
      "mode": "100644",
      "type": "blob",
      "sha": "3171bfc7a0a6b3b36745b4f7f0c7743f0afad953",
      "size": 495,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/3171bfc7a0a6b3b36745b4f7f0c7743f0afad953"
    },
    {
      "path": "scripts/tests/fixtures/catalogs/phosphor-core.json",
      "mode": "100644",
      "type": "blob",
      "sha": "be0edd337f2c731af41b8a745d37089172c5dc60",
      "size": 571,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/be0edd337f2c731af41b8a745d37089172c5dc60"
    },
    {
      "path": "scripts/tests/fixtures/catalogs/phosphor-package.json",
      "mode": "100644",
      "type": "blob",
      "sha": "ad9e6ef4b835e65a6c0bd0ad9d11f0517fd718c1",
      "size": 370,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/ad9e6ef4b835e65a6c0bd0ad9d11f0517fd718c1"
    },
    {
      "path": "scripts/tests/fixtures/catalogs/phosphor-react-exports.json",
      "mode": "100644",
      "type": "blob",
      "sha": "4a0b4587ce9876acac1904831ea774bbf8c69edf",
      "size": 87,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/4a0b4587ce9876acac1904831ea774bbf8c69edf"
    },
    {
      "path": "scripts/tests/fixtures/catalogs/phosphor-react-package.json",
      "mode": "100644",
      "type": "blob",
      "sha": "a0db183da61e63f3a8f9e3fbfba7405144f41c1e",
      "size": 81,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/a0db183da61e63f3a8f9e3fbfba7405144f41c1e"
    },
    {
      "path": "scripts/tests/fixtures/relevance-baseline.json",
      "mode": "100644",
      "type": "blob",
      "sha": "0894a44cc154a01d3b2d624a66c30e7ac3e1a3d5",
      "size": 89426,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/0894a44cc154a01d3b2d624a66c30e7ac3e1a3d5"
    },
    {
      "path": "scripts/tests/fixtures/relevance-cases.json",
      "mode": "100644",
      "type": "blob",
      "sha": "f99dceadb20c550df29dad4a77ec19dc2dba4654",
      "size": 57756,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/f99dceadb20c550df29dad4a77ec19dc2dba4654"
    },
    {
      "path": "scripts/tests/fixtures/relevance-thresholds.json",
      "mode": "100644",
      "type": "blob",
      "sha": "c89a2f54960beaa22dc9e69529f67690f3b7882b",
      "size": 6103,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/c89a2f54960beaa22dc9e69529f67690f3b7882b"
    },
    {
      "path": "scripts/tests/test_ambient_motion.py",
      "mode": "100644",
      "type": "blob",
      "sha": "0f0a61d684ff83c6dda2a31804245d0da8d828e4",
      "size": 5234,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/0f0a61d684ff83c6dda2a31804245d0da8d828e4"
    },
    {
      "path": "scripts/tests/test_ansi_display_width.py",
      "mode": "100644",
      "type": "blob",
      "sha": "832e55420645acc37f21271b274dc711755d3508",
      "size": 3536,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/832e55420645acc37f21271b274dc711755d3508"
    },
    {
      "path": "scripts/tests/test_catalog_refresh.py",
      "mode": "100644",
      "type": "blob",
      "sha": "8379cc3a224bb9f3dca2a3ebd561cd92b7e05ae4",
      "size": 19466,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/8379cc3a224bb9f3dca2a3ebd561cd92b7e05ae4"
    },
    {
      "path": "scripts/tests/test_catalog_summary_line_endings.py",
      "mode": "100644",
      "type": "blob",
      "sha": "056c8e5e7d8ba69c87c31c8ad7bcd32ca3d7223c",
      "size": 2947,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/056c8e5e7d8ba69c87c31c8ad7bcd32ca3d7223c"
    },
    {
      "path": "scripts/tests/test_chinese_script_locale.py",
      "mode": "100644",
      "type": "blob",
      "sha": "a9b2f2f94b11630f71763330031d7901febe7e35",
      "size": 4515,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/a9b2f2f94b11630f71763330031d7901febe7e35"
    },
    {
      "path": "scripts/tests/test_cjk_search_aliases.py",
      "mode": "100644",
      "type": "blob",
      "sha": "c83c70378853bbfa4d4c0f4a5e46c0a89b59174a",
      "size": 2644,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/c83c70378853bbfa4d4c0f4a5e46c0a89b59174a"
    },
    {
      "path": "scripts/tests/test_core.py",
      "mode": "100644",
      "type": "blob",
      "sha": "4b98ee7a1b5ffead439526015cd7bda0147501c1",
      "size": 19146,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/4b98ee7a1b5ffead439526015cd7bda0147501c1"
    },
    {
      "path": "scripts/tests/test_core_data_quality.py",
      "mode": "100644",
      "type": "blob",
      "sha": "6d36c79b1f9f8c68c4b02f86a09c5e5f9ba410fe",
      "size": 8954,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/6d36c79b1f9f8c68c4b02f86a09c5e5f9ba410fe"
    },
    {
      "path": "scripts/tests/test_data_contracts.py",
      "mode": "100644",
      "type": "blob",
      "sha": "efff02b30f2aaf58d68a8270004098796de826e8",
      "size": 19513,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/efff02b30f2aaf58d68a8270004098796de826e8"
    },
    {
      "path": "scripts/tests/test_design_system_density.py",
      "mode": "100644",
      "type": "blob",
      "sha": "8dd616430b653579bd01902fb529481a4ca3b369",
      "size": 4609,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/8dd616430b653579bd01902fb529481a4ca3b369"
    },
    {
      "path": "scripts/tests/test_design_system_mode.py",
      "mode": "100644",
      "type": "blob",
      "sha": "fdf311358bf25886dd68df7c4cf2347c12b1e860",
      "size": 16326,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/fdf311358bf25886dd68df7c4cf2347c12b1e860"
    },
    {
      "path": "scripts/tests/test_design_system_preview.py",
      "mode": "100644",
      "type": "blob",
      "sha": "20f6112d4c547da35b57e5f70ad527da7448e604",
      "size": 11813,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/20f6112d4c547da35b57e5f70ad527da7448e604"
    },
    {
      "path": "scripts/tests/test_design_system_stack.py",
      "mode": "100644",
      "type": "blob",
      "sha": "50f0080300b56f4891014d878edddb781b36d7de",
      "size": 2261,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/50f0080300b56f4891014d878edddb781b36d7de"
    },
    {
      "path": "scripts/tests/test_design_system_tokens.py",
      "mode": "100644",
      "type": "blob",
      "sha": "d2724de3c20353afe918cb5b0c9e25e3e857355d",
      "size": 13259,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/d2724de3c20353afe918cb5b0c9e25e3e857355d"
    },
    {
      "path": "scripts/tests/test_detect_page_type.py",
      "mode": "100644",
      "type": "blob",
      "sha": "5032c8cb5ef1e64d76d306efaa12f269e557ed0c",
      "size": 828,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/5032c8cb5ef1e64d76d306efaa12f269e557ed0c"
    },
    {
      "path": "scripts/tests/test_form_error_handling.py",
      "mode": "100644",
      "type": "blob",
      "sha": "1692ac3f27286fd885183bbd336c263df1860fbd",
      "size": 4045,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/1692ac3f27286fd885183bbd336c263df1860fbd"
    },
    {
      "path": "scripts/tests/test_ime_composition.py",
      "mode": "100644",
      "type": "blob",
      "sha": "f388e724a975503ebc7d7208f85f500456fb67bd",
      "size": 4702,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/f388e724a975503ebc7d7208f85f500456fb67bd"
    },
    {
      "path": "scripts/tests/test_map_guidance.py",
      "mode": "100644",
      "type": "blob",
      "sha": "3fcce652960b6c00750eae83c91d71213eef0c96",
      "size": 3926,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/3fcce652960b6c00750eae83c91d71213eef0c96"
    },
    {
      "path": "scripts/tests/test_map_product_types.py",
      "mode": "100644",
      "type": "blob",
      "sha": "46e8547ec8bc7ba90f9940a49ea9cab80b59b751",
      "size": 2198,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/46e8547ec8bc7ba90f9940a49ea9cab80b59b751"
    },
    {
      "path": "scripts/tests/test_missing_data_files.py",
      "mode": "100644",
      "type": "blob",
      "sha": "6fe6a9e08c04b003ed7911a52a90e6d4c9d04c4a",
      "size": 6735,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/6fe6a9e08c04b003ed7911a52a90e6d4c9d04c4a"
    },
    {
      "path": "scripts/tests/test_native_desktop_stack_freshness.py",
      "mode": "100644",
      "type": "blob",
      "sha": "1bbac7eaee7f4cbb7d84c11f6b5cdc9a001aa51b",
      "size": 8551,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/1bbac7eaee7f4cbb7d84c11f6b5cdc9a001aa51b"
    },
    {
      "path": "scripts/tests/test_persist_slug.py",
      "mode": "100644",
      "type": "blob",
      "sha": "d28631d0e8b5830ec3dd5169aab72bd023553fdc",
      "size": 2522,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/d28631d0e8b5830ec3dd5169aab72bd023553fdc"
    },
    {
      "path": "scripts/tests/test_portuguese_search_aliases.py",
      "mode": "100644",
      "type": "blob",
      "sha": "c1d4ba2709b58acd8c6c326a5dec170e3e6fc546",
      "size": 4372,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/c1d4ba2709b58acd8c6c326a5dec170e3e6fc546"
    },
    {
      "path": "scripts/tests/test_query_contract_order.py",
      "mode": "100644",
      "type": "blob",
      "sha": "cc674bb5ee53ea2251afb560011fa68e7fc42c0c",
      "size": 808,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/cc674bb5ee53ea2251afb560011fa68e7fc42c0c"
    },
    {
      "path": "scripts/tests/test_relevance_evaluator.py",
      "mode": "100644",
      "type": "blob",
      "sha": "ed158e2d4e39a342090b29435dee25bcf5c4444f",
      "size": 8430,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/ed158e2d4e39a342090b29435dee25bcf5c4444f"
    },
    {
      "path": "scripts/tests/test_rtl_support.py",
      "mode": "100644",
      "type": "blob",
      "sha": "6c070634b348b5b42bdafdb60d9e476a44b37fcf",
      "size": 18025,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/6c070634b348b5b42bdafdb60d9e476a44b37fcf"
    },
    {
      "path": "scripts/tests/test_search_cli_options.py",
      "mode": "100644",
      "type": "blob",
      "sha": "79582fa989481a2c04b8e2608796f1f975e2a5d2",
      "size": 8708,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/79582fa989481a2c04b8e2608796f1f975e2a5d2"
    },
    {
      "path": "scripts/tests/test_skill_script_paths.py",
      "mode": "100644",
      "type": "blob",
      "sha": "36514964d7ea6edcadc169e0d713c18b1cc0bb09",
      "size": 4305,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/36514964d7ea6edcadc169e0d713c18b1cc0bb09"
    },
    {
      "path": "scripts/tests/test_style_taxonomy.py",
      "mode": "100644",
      "type": "blob",
      "sha": "d04913bb025aa5bbce7da31aa0869cb3550b5c99",
      "size": 7425,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/d04913bb025aa5bbce7da31aa0869cb3550b5c99"
    },
    {
      "path": "scripts/tests/test_text_layout_resilience.py",
      "mode": "100644",
      "type": "blob",
      "sha": "8db3b873f958b93906abb8f4e4d6ef75a344c76e",
      "size": 5874,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/8db3b873f958b93906abb8f4e4d6ef75a344c76e"
    },
    {
      "path": "scripts/tests/test_web_stack_freshness.py",
      "mode": "100644",
      "type": "blob",
      "sha": "ad3d5720fd854b129aa9ba2dd6ee546287ae1399",
      "size": 8288,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/ad3d5720fd854b129aa9ba2dd6ee546287ae1399"
    },
    {
      "path": "scripts/validate_data.py",
      "mode": "100644",
      "type": "blob",
      "sha": "3020ae7d08c68000f014e290b7fd4a83bfee96ac",
      "size": 52680,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/3020ae7d08c68000f014e290b7fd4a83bfee96ac"
    }
  ],
  "truncated": false
}
https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/trees/main:agent/AGENT%201%20%E2%80%94%20SENIOR%20GAME%20PROGRAMMER/skills/impeccable?recursive=1 có
{
  "sha": "caf6fc4424443c0c1988fcde8d99ae9bd167e61e",
  "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/trees/caf6fc4424443c0c1988fcde8d99ae9bd167e61e",
  "tree": [
    {
      "path": "IMPORT_NOTES.md",
      "mode": "100644",
      "type": "blob",
      "sha": "ae736d93362d4d1ef44b230d3d8854abce79e560",
      "size": 3732,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/ae736d93362d4d1ef44b230d3d8854abce79e560"
    },
    {
      "path": "LICENSE",
      "mode": "100644",
      "type": "blob",
      "sha": "bb3f6d23b1f8025514a62a12b51b47d73e3c9aa9",
      "size": 10766,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/bb3f6d23b1f8025514a62a12b51b47d73e3c9aa9"
    },
    {
      "path": "NOTICE.md",
      "mode": "100644",
      "type": "blob",
      "sha": "b3b0b36f8cacff90fe8fab2c9a17c69b0365cea6",
      "size": 1966,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/b3b0b36f8cacff90fe8fab2c9a17c69b0365cea6"
    },
    {
      "path": "SKILL.md",
      "mode": "100644",
      "type": "blob",
      "sha": "50e0f35dc5a1ec85d2ccf2cd8bef981411ac95e9",
      "size": 7937,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/50e0f35dc5a1ec85d2ccf2cd8bef981411ac95e9"
    },
    {
      "path": "UPSTREAM_README.md",
      "mode": "100644",
      "type": "blob",
      "sha": "ac4dedf50913431ee412e0ded8a2aeda0d05c11c",
      "size": 20803,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/ac4dedf50913431ee412e0ded8a2aeda0d05c11c"
    },
    {
      "path": "reference",
      "mode": "040000",
      "type": "tree",
      "sha": "f9ed5101f0dcffc0aecdffe738ce74391bb3bd71",
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/trees/f9ed5101f0dcffc0aecdffe738ce74391bb3bd71"
    },
    {
      "path": "reference/adapt.md",
      "mode": "100644",
      "type": "blob",
      "sha": "6b1a6d06c89584e8f827c2d55c8e9f69ddf44a08",
      "size": 11375,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/6b1a6d06c89584e8f827c2d55c8e9f69ddf44a08"
    },
    {
      "path": "reference/adapt.native.md",
      "mode": "100644",
      "type": "blob",
      "sha": "877871aa0314ab96814f5794ffabda43ac986fea",
      "size": 3910,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/877871aa0314ab96814f5794ffabda43ac986fea"
    },
    {
      "path": "reference/android.md",
      "mode": "100644",
      "type": "blob",
      "sha": "32a5cf7ccfd78afe659f10f80cca6bbb3ef7de69",
      "size": 4203,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/32a5cf7ccfd78afe659f10f80cca6bbb3ef7de69"
    },
    {
      "path": "reference/animate.md",
      "mode": "100644",
      "type": "blob",
      "sha": "bbe772a549b47f45df0468ecd974a7283597243c",
      "size": 8755,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/bbe772a549b47f45df0468ecd974a7283597243c"
    },
    {
      "path": "reference/audit.md",
      "mode": "100644",
      "type": "blob",
      "sha": "c6d652f17a12341392f34b4b4ac99780753f3fa5",
      "size": 12658,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/c6d652f17a12341392f34b4b4ac99780753f3fa5"
    },
    {
      "path": "reference/audit.native.md",
      "mode": "100644",
      "type": "blob",
      "sha": "18e060472bb413f95bb403b63794ecdc7aaa0090",
      "size": 9232,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/18e060472bb413f95bb403b63794ecdc7aaa0090"
    },
    {
      "path": "reference/bolder.md",
      "mode": "100644",
      "type": "blob",
      "sha": "15ffa33e45abea6fbb49f9aae07d4bd38136b3fb",
      "size": 3488,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/15ffa33e45abea6fbb49f9aae07d4bd38136b3fb"
    },
    {
      "path": "reference/clarify.md",
      "mode": "100644",
      "type": "blob",
      "sha": "3047a9d82b9cfa31b392e35c643d82bcdb50250a",
      "size": 4590,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/3047a9d82b9cfa31b392e35c643d82bcdb50250a"
    },
    {
      "path": "reference/colorize.md",
      "mode": "100644",
      "type": "blob",
      "sha": "dc45f88c5f81c61355a915c6ea1391b1a36c9ba8",
      "size": 4537,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/dc45f88c5f81c61355a915c6ea1391b1a36c9ba8"
    },
    {
      "path": "reference/component-review.md",
      "mode": "100644",
      "type": "blob",
      "sha": "b8fe9bb7b0bf21622a7973c0649edb221105e939",
      "size": 7990,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/b8fe9bb7b0bf21622a7973c0649edb221105e939"
    },
    {
      "path": "reference/craft-floor.md",
      "mode": "100644",
      "type": "blob",
      "sha": "56fec40fe0adc6cb0667cdf752525a3a82529a8a",
      "size": 4021,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/56fec40fe0adc6cb0667cdf752525a3a82529a8a"
    },
    {
      "path": "reference/craft.md",
      "mode": "100644",
      "type": "blob",
      "sha": "dbbc9402c07cdab21f2b6eb69279b8435fecfd7f",
      "size": 555,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/dbbc9402c07cdab21f2b6eb69279b8435fecfd7f"
    },
    {
      "path": "reference/critique-rubric.md",
      "mode": "100644",
      "type": "blob",
      "sha": "525c60a3ba8b3edbcbcf1fb0de1104eb8168d2cf",
      "size": 19937,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/525c60a3ba8b3edbcbcf1fb0de1104eb8168d2cf"
    },
    {
      "path": "reference/critique.md",
      "mode": "100644",
      "type": "blob",
      "sha": "e2bc0f44c60f0318bba45f4c093be0308d99e58c",
      "size": 20459,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/e2bc0f44c60f0318bba45f4c093be0308d99e58c"
    },
    {
      "path": "reference/degraded",
      "mode": "040000",
      "type": "tree",
      "sha": "fffe1171583c8cd946f93847244c2a6667d706d5",
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/trees/fffe1171583c8cd946f93847244c2a6667d706d5"
    },
    {
      "path": "reference/degraded/asset-producer.md",
      "mode": "100644",
      "type": "blob",
      "sha": "1985f8b50667d0a79cc7fecf25840369053fe077",
      "size": 8466,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/1985f8b50667d0a79cc7fecf25840369053fe077"
    },
    {
      "path": "reference/degraded/documenter.md",
      "mode": "100644",
      "type": "blob",
      "sha": "2090bd8b11bd51abd6fa37846404986fc886a1d4",
      "size": 3834,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/2090bd8b11bd51abd6fa37846404986fc886a1d4"
    },
    {
      "path": "reference/degraded/finish-reviewer.md",
      "mode": "100644",
      "type": "blob",
      "sha": "ebe8cd18263e3acd8de640081ef444f682504ca7",
      "size": 16751,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/ebe8cd18263e3acd8de640081ef444f682504ca7"
    },
    {
      "path": "reference/degraded/manual-edit-applier.md",
      "mode": "100644",
      "type": "blob",
      "sha": "ce5f0d88926f43dff9e86b88500740cc50630d24",
      "size": 6730,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/ce5f0d88926f43dff9e86b88500740cc50630d24"
    },
    {
      "path": "reference/degraded/motion-reviewer.md",
      "mode": "100644",
      "type": "blob",
      "sha": "422b5c0b7effd6ad285a3404989dc907ca4a519c",
      "size": 6666,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/422b5c0b7effd6ad285a3404989dc907ca4a519c"
    },
    {
      "path": "reference/delight.md",
      "mode": "100644",
      "type": "blob",
      "sha": "798c43a5b735a5b75b67484c516821f1355dfbd6",
      "size": 3716,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/798c43a5b735a5b75b67484c516821f1355dfbd6"
    },
    {
      "path": "reference/distill.md",
      "mode": "100644",
      "type": "blob",
      "sha": "ca2e89bedb28015d8dae620ea7fe4f027b302984",
      "size": 5628,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/ca2e89bedb28015d8dae620ea7fe4f027b302984"
    },
    {
      "path": "reference/doctor.md",
      "mode": "100644",
      "type": "blob",
      "sha": "6a0e863812e94cba7f294ee7753dad676ff84b6e",
      "size": 3861,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/6a0e863812e94cba7f294ee7753dad676ff84b6e"
    },
    {
      "path": "reference/document.md",
      "mode": "100644",
      "type": "blob",
      "sha": "e7c41fad326e70d7205ea2fc2f75e3eaf2bc58c1",
      "size": 13863,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/e7c41fad326e70d7205ea2fc2f75e3eaf2bc58c1"
    },
    {
      "path": "reference/extract.md",
      "mode": "100644",
      "type": "blob",
      "sha": "ad1e1e5e89123bb65eff551a4b224cec1bd0f16e",
      "size": 3339,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/ad1e1e5e89123bb65eff551a4b224cec1bd0f16e"
    },
    {
      "path": "reference/generate.md",
      "mode": "100644",
      "type": "blob",
      "sha": "a68242930bfa31baf1d819d9489458f8980fbe62",
      "size": 8141,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/a68242930bfa31baf1d819d9489458f8980fbe62"
    },
    {
      "path": "reference/harden.md",
      "mode": "100644",
      "type": "blob",
      "sha": "7ab0ae26056e590a8104fcbddddbbe99943a041a",
      "size": 11336,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/7ab0ae26056e590a8104fcbddddbbe99943a041a"
    },
    {
      "path": "reference/hooks.md",
      "mode": "100644",
      "type": "blob",
      "sha": "692e2e2acc067f7d70f5cce01c30c519a6df8d2b",
      "size": 10553,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/692e2e2acc067f7d70f5cce01c30c519a6df8d2b"
    },
    {
      "path": "reference/init.md",
      "mode": "100644",
      "type": "blob",
      "sha": "c637a06967a5b3cca108e1df00e102ba8a4481c8",
      "size": 8764,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/c637a06967a5b3cca108e1df00e102ba8a4481c8"
    },
    {
      "path": "reference/ios.md",
      "mode": "100644",
      "type": "blob",
      "sha": "c6244dfe32176e5718d86211b7d1eb5601eb0860",
      "size": 3812,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/c6244dfe32176e5718d86211b7d1eb5601eb0860"
    },
    {
      "path": "reference/layout.md",
      "mode": "100644",
      "type": "blob",
      "sha": "f22492b66cf1497d721cba53f1ce6dd7ae06819d",
      "size": 5178,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/f22492b66cf1497d721cba53f1ce6dd7ae06819d"
    },
    {
      "path": "reference/live-setup.md",
      "mode": "100644",
      "type": "blob",
      "sha": "1e54858c0ab88c58d3c74196c6a1c568bd07ef31",
      "size": 5918,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/1e54858c0ab88c58d3c74196c6a1c568bd07ef31"
    },
    {
      "path": "reference/live.md",
      "mode": "100644",
      "type": "blob",
      "sha": "15e830261aa88e7e6d13b3452771f789c9a610dc",
      "size": 23976,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/15e830261aa88e7e6d13b3452771f789c9a610dc"
    },
    {
      "path": "reference/mode-operate.md",
      "mode": "100644",
      "type": "blob",
      "sha": "833775ba85f03bf65a4c1b23e39192f7653414e6",
      "size": 4716,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/833775ba85f03bf65a4c1b23e39192f7653414e6"
    },
    {
      "path": "reference/mode-persuade.md",
      "mode": "100644",
      "type": "blob",
      "sha": "9c152d67064fb8453a7eaa89de20c35fc115b085",
      "size": 3638,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/9c152d67064fb8453a7eaa89de20c35fc115b085"
    },
    {
      "path": "reference/mode-read.md",
      "mode": "100644",
      "type": "blob",
      "sha": "b30c4c9139e3094bd35c60738decb6109326153f",
      "size": 4396,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/b30c4c9139e3094bd35c60738decb6109326153f"
    },
    {
      "path": "reference/new-work-comp.md",
      "mode": "100644",
      "type": "blob",
      "sha": "5671611141f8a6fe4b18c4b4036b188a68ba5c2e",
      "size": 14581,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/5671611141f8a6fe4b18c4b4036b188a68ba5c2e"
    },
    {
      "path": "reference/new-work-world.md",
      "mode": "100644",
      "type": "blob",
      "sha": "d3fa05407a6ddfbd852d4ca9958f7e88a61de842",
      "size": 20905,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/d3fa05407a6ddfbd852d4ca9958f7e88a61de842"
    },
    {
      "path": "reference/new-work.md",
      "mode": "100644",
      "type": "blob",
      "sha": "5684c13df9ac78f780ee50dc47eefe3d1fb7de78",
      "size": 22993,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/5684c13df9ac78f780ee50dc47eefe3d1fb7de78"
    },
    {
      "path": "reference/onboard.md",
      "mode": "100644",
      "type": "blob",
      "sha": "c4df3b6bfc7217937193626c281d83afe169e193",
      "size": 7966,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/c4df3b6bfc7217937193626c281d83afe169e193"
    },
    {
      "path": "reference/operate.md",
      "mode": "100644",
      "type": "blob",
      "sha": "4e9fdabcc80be647348ecb658be61ca57f589f9a",
      "size": 4307,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/4e9fdabcc80be647348ecb658be61ca57f589f9a"
    },
    {
      "path": "reference/optimize.md",
      "mode": "100644",
      "type": "blob",
      "sha": "3f3fc7c33e21b029d5888112a566a547f30a3520",
      "size": 7577,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/3f3fc7c33e21b029d5888112a566a547f30a3520"
    },
    {
      "path": "reference/overdrive.md",
      "mode": "100644",
      "type": "blob",
      "sha": "4ae2995f307494be342ee64d84dd7fac2f576a34",
      "size": 9194,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/4ae2995f307494be342ee64d84dd7fac2f576a34"
    },
    {
      "path": "reference/polish.md",
      "mode": "100644",
      "type": "blob",
      "sha": "83003c1a444e6bb7852deef22c4ad19f7360b583",
      "size": 5821,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/83003c1a444e6bb7852deef22c4ad19f7360b583"
    },
    {
      "path": "reference/quieter.md",
      "mode": "100644",
      "type": "blob",
      "sha": "aab64e96cb1913725a7b3d0f9974d59bcbf1b1ea",
      "size": 4998,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/aab64e96cb1913725a7b3d0f9974d59bcbf1b1ea"
    },
    {
      "path": "reference/region-map.md",
      "mode": "100644",
      "type": "blob",
      "sha": "207a2005ac18073dc6db6a619a8d266a29ac4693",
      "size": 3352,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/207a2005ac18073dc6db6a619a8d266a29ac4693"
    },
    {
      "path": "reference/routing.md",
      "mode": "100644",
      "type": "blob",
      "sha": "e06a4eaa39bfee2082d8220502876c9845bff6ef",
      "size": 3463,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/e06a4eaa39bfee2082d8220502876c9845bff6ef"
    },
    {
      "path": "reference/shape.md",
      "mode": "100644",
      "type": "blob",
      "sha": "8405a069338ee74c10941d5058ba8e94e8a74727",
      "size": 3684,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/8405a069338ee74c10941d5058ba8e94e8a74727"
    },
    {
      "path": "reference/typeset.md",
      "mode": "100644",
      "type": "blob",
      "sha": "b57a5e0c9e8f316f1c7f9170a3fe8dae812534b4",
      "size": 7052,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/b57a5e0c9e8f316f1c7f9170a3fe8dae812534b4"
    },
    {
      "path": "reference/visualize.md",
      "mode": "100644",
      "type": "blob",
      "sha": "185f7f1fb0cf465d1428927a66fda9db1078bc8e",
      "size": 14093,
      "url": "https://api.github.com/repos/ethantech-2925/Aetherionrealm/git/blobs/185f7f1fb0cf465d1428927a66fda9db1078bc8e"
    }
  ],
  "truncated": false
}


