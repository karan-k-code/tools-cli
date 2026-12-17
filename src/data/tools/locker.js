export const locker = {
  id: "locker",
  name: "locker",
  category: "Utilities",
  color: "#14b8a6",
  accentClass: "locker-accent",
  github: "https://github.com/karan-k-code/locker",
  tagline:
    "Compress and encrypt folders into password-protected .locked files with AES-256.",
  description:
    "locker is a lightweight .NET 8 CLI tool that compresses folders into ZIP archives and encrypts them into password-protected .locked files using PBKDF2-SHA256 (600,000 iterations), AES-256-CBC, and HMAC-SHA256 Encrypt-then-MAC authentication, and decrypts/extracts them back on demand.",
  install: {
    windows:
      "Download setup.exe from github.com/karan-k-code/locker/releases and run .\\setup.exe",
    mac: "curl -L https://github.com/karan-k-code/locker/releases/latest/download/locker-macos-arm64 -o locker && chmod +x locker && sudo mv locker /usr/local/bin/locker",
    linux:
      "curl -L https://github.com/karan-k-code/locker/releases/latest/download/locker-linux-x64 -o locker && chmod +x locker && sudo mv locker /usr/local/bin/locker",
  },
  visualConcept: {
    title: "Folder Encryption Lifecycle",
    steps: [
      {
        name: "ZIP Archive",
        desc: "Compresses the target folder into a temporary ZIP archive (Optimal compression).",
        status: "modified",
      },
      {
        name: "PBKDF2-SHA256",
        desc: "Derives 256-bit encryption and MAC keys using 600,000 iterations + 16-byte salt.",
        status: "staged",
      },
      {
        name: "AES-256 + HMAC",
        desc: "Encrypts payload with AES-256-CBC and signs header + ciphertext via HMAC-SHA256.",
        status: "committed",
      },
      {
        name: ".locked Output",
        desc: "Atomically writes <folder>.locked and removes source unless --keep is passed.",
        status: "remote",
      },
    ],
  },
  interactiveBuilder: {
    title: "locker Command Builder",
    description:
      "Configure folder locking, .locked file decryption, --keep retention flags, or source execution via dotnet run.",
    options: [
      {
        id: "action",
        label: "Action",
        type: "select",
        defaultValue: "lock",
        choices: [
          { value: "lock", label: "Lock Folder (locker lock)" },
          { value: "unlock", label: "Unlock File (locker unlock)" },
          { value: "dotnet-lock", label: "Lock via Source (dotnet run -- lock)" },
          {
            value: "dotnet-unlock",
            label: "Unlock via Source (dotnet run -- unlock)",
          },
          { value: "version", label: "Check Version (locker --version)" },
          { value: "help", label: "Show Usage Help (locker --help)" },
        ],
      },
      {
        id: "folderPath",
        label: "Folder Path",
        type: "text",
        defaultValue: ".\\my-secret-folder",
        condition: (opts) =>
          opts.action === "lock" || opts.action === "dotnet-lock",
      },
      {
        id: "lockedFile",
        label: ".locked File Path",
        type: "text",
        defaultValue: ".\\my-secret-folder.locked",
        condition: (opts) =>
          opts.action === "unlock" || opts.action === "dotnet-unlock",
      },
      {
        id: "keepSource",
        label: "Keep Original File/Folder (--keep)",
        type: "boolean",
        defaultValue: false,
        condition: (opts) =>
          opts.action === "lock" ||
          opts.action === "unlock" ||
          opts.action === "dotnet-lock" ||
          opts.action === "dotnet-unlock",
      },
    ],
    generator: (opts) => {
      const folderPath = opts.folderPath || ".\\my-secret-folder";
      const lockedFile = opts.lockedFile || ".\\my-secret-folder.locked";
      const keepFlag = opts.keepSource ? " --keep" : "";

      switch (opts.action) {
        case "lock": {
          const explanation = [
            {
              part: "locker lock",
              desc: "Compresses and encrypts the target folder into a .locked file after masked password confirmation.",
            },
            {
              part: folderPath,
              desc: "Path to the folder to encrypt (refuses root drives and existing .locked targets).",
            },
          ];
          if (opts.keepSource) {
            explanation.push({
              part: "--keep",
              desc: "Keeps the original folder on disk after creating the .locked archive.",
            });
          }
          return {
            command: `locker lock ${folderPath}${keepFlag}`,
            explanation,
          };
        }
        case "unlock": {
          const explanation = [
            {
              part: "locker unlock",
              desc: "Verifies HMAC-SHA256 tag in constant time, decrypts, and extracts the archive.",
            },
            {
              part: lockedFile,
              desc: "Path to the encrypted .locked file (supports both v2 and legacy v1 files).",
            },
          ];
          if (opts.keepSource) {
            explanation.push({
              part: "--keep",
              desc: "Preserves the .locked file instead of deleting it after extraction.",
            });
          }
          return {
            command: `locker unlock ${lockedFile}${keepFlag}`,
            explanation,
          };
        }
        case "dotnet-lock": {
          const explanation = [
            {
              part: "dotnet run --",
              desc: "Runs the locker .NET 8 CLI directly from source and forwards arguments.",
            },
            {
              part: `lock ${folderPath}`,
              desc: "Encrypts the target folder into <folder>.locked.",
            },
          ];
          if (opts.keepSource) {
            explanation.push({
              part: "--keep",
              desc: "Retains the original source folder after encryption.",
            });
          }
          return {
            command: `dotnet run -- lock ${folderPath}${keepFlag}`,
            explanation,
          };
        }
        case "dotnet-unlock": {
          const explanation = [
            {
              part: "dotnet run --",
              desc: "Runs locker from source using the .NET 8 SDK.",
            },
            {
              part: `unlock ${lockedFile}`,
              desc: "Decrypts and extracts the .locked archive.",
            },
          ];
          if (opts.keepSource) {
            explanation.push({
              part: "--keep",
              desc: "Retains the .locked file after successful extraction.",
            });
          }
          return {
            command: `dotnet run -- unlock ${lockedFile}${keepFlag}`,
            explanation,
          };
        }
        case "version":
          return {
            command: "locker --version",
            explanation: [
              {
                part: "--version",
                desc: "Prints the installed locker CLI version (short alias: -v).",
              },
            ],
          };
        case "help":
          return {
            command: "locker --help",
            explanation: [
              {
                part: "--help",
                desc: "Displays command syntax and option flags (aliases: -h, /?).",
              },
            ],
          };
        default:
          return {
            command: `locker lock ${folderPath}`,
            explanation: [],
          };
      }
    },
    simulatedOutput: (opts) => {
      const folderPath = opts.folderPath || ".\\my-secret-folder";
      const lockedFile = opts.lockedFile || ".\\my-secret-folder.locked";
      const extractedDir = lockedFile.endsWith(".locked")
        ? lockedFile.slice(0, -7)
        : `${lockedFile}_unlocked`;

      switch (opts.action) {
        case "lock":
        case "dotnet-lock":
          return `Enter password: ************
Confirm password: ************
Compressing ${folderPath}...
Deriving keys (PBKDF2-SHA256, 600,000 iterations)...
Encrypting with AES-256-CBC + HMAC-SHA256...
\x1b[32mLocked -> ${folderPath}.locked\x1b[0m${opts.keepSource ? "\n\x1b[36mKept original folder (--keep)\x1b[0m" : "\nOriginal folder removed."}`;
        case "unlock":
        case "dotnet-unlock":
          return `Enter password: ************
Verifying HMAC-SHA256 signature...
Decrypting AES-256-CBC payload...
Extracting archive -> ${extractedDir}
\x1b[32mUnlocked -> ${extractedDir}\x1b[0m${opts.keepSource ? "\n\x1b[36mKept archive file (--keep)\x1b[0m" : "\nEncrypted .locked file removed."}`;
        case "version":
          return `locker v2.0.0 (.NET 8)`;
        case "help":
          return `Usage:
  locker lock <folder-path> [--keep]
  locker unlock <file.locked> [--keep]

Options:
  -k, --keep       Keep original folder or .locked file
  -v, --version    Show installed locker version
  -h, --help, /?   Show usage help`;
        default:
          return "";
      }
    },
  },
  cheatsheets: [
    {
      title: "Lock & Unlock Commands",
      icon: "🔒",
      commands: [
        {
          cmd: "locker lock .\\my-secret-folder",
          desc: "Compress and encrypt a folder into my-secret-folder.locked (removes original).",
        },
        {
          cmd: "locker lock .\\my-secret-folder --keep",
          desc: "Encrypt the folder while keeping the original folder intact.",
        },
        {
          cmd: "locker unlock .\\my-secret-folder.locked",
          desc: "Decrypt and extract the .locked archive (removes .locked file).",
        },
        {
          cmd: "locker unlock .\\my-secret-folder.locked --keep",
          desc: "Decrypt and extract while keeping the .locked archive file.",
        },
      ],
    },
    {
      title: "Flags & Run from Source",
      icon: "⚙️",
      commands: [
        {
          cmd: "locker --version",
          desc: "Show the installed locker version (-v).",
        },
        {
          cmd: "locker --help",
          desc: "Print command usage help (-h or /?).",
        },
        {
          cmd: "dotnet run -- lock .\\my-secret-folder",
          desc: "Run folder encryption directly from the .NET 8 project source.",
        },
        {
          cmd: "dotnet run -- unlock .\\my-secret-folder.locked",
          desc: "Run archive decryption directly from the .NET 8 project source.",
        },
      ],
    },
    {
      title: "Install, Build & Uninstall",
      icon: "📦",
      commands: [
        {
          cmd: ".\\setup.exe",
          desc: "Install locker.exe to %LOCALAPPDATA%\\Programs\\locker and add to PATH.",
        },
        {
          cmd: ".\\setup.exe --uninstall",
          desc: "Uninstall locker.exe and clean up PATH configuration.",
        },
        {
          cmd: "dotnet build",
          desc: "Build the locker CLI from source (requires .NET 8 SDK).",
        },
        {
          cmd: "xattr -d com.apple.quarantine /usr/local/bin/locker",
          desc: "Clear macOS Gatekeeper quarantine flag for portable binary.",
        },
      ],
    },
  ],
};
