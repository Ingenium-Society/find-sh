---
title: "Navigate and work with files"
category: "Engineering Foundations"
difficulty: "beginner"
updatedAt: "2026-12-13"
order: 3
---

# Navigate and work with files

**Outcome:** use the terminal to create and find a disposable file. A relative path starts at your current directory; an absolute path names a location from the filesystem root or drive.

In Bash/Zsh (including WSL):

```bash
cd ~
mkdir -p projects/ingenium-practice
cd projects/ingenium-practice
pwd
echo Hello > note.txt
ls
cat note.txt
cp note.txt copy.txt
mv copy.txt renamed.txt
```

Native PowerShell:

```powershell
Set-Location $HOME
New-Item -ItemType Directory -Force projects/ingenium-practice
Set-Location projects/ingenium-practice
Get-Location
Set-Content note.txt "Hello"
Get-ChildItem
Get-Content note.txt
Copy-Item note.txt copy.txt
Move-Item copy.txt renamed.txt
```

These examples overwrite the contents of `note.txt`; use only a new practice folder. You should see two files, `note.txt` and `renamed.txt`. Open both with your editor.

| Purpose | Bash/Zsh | PowerShell |
| --- | --- | --- |
| Where am I? | `pwd` | `Get-Location` |
| List contents | `ls` | `Get-ChildItem` |
| Go to parent | `cd ..` | `Set-Location ..` |
| Go home | `cd ~` | `Set-Location $HOME` |

Do not use recursive deletion while learning. If you get a permission error, check your current path first; do not add `sudo` to a file command just to make it work.

**Checkpoint:** move to the parent and back into the practice folder without opening the file manager. Predict what each path means.

## References & Further Reading

- [Canonical — Linux command line tutorial](https://ubuntu.com/tutorials/command-line-for-beginners)
- [Microsoft — PowerShell navigation](https://learn.microsoft.com/en-us/powershell/scripting/samples/managing-current-location)

## Next

[Run commands and read errors](/tutorials/foundations/commands-and-errors)
