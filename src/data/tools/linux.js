export const linux = {
  id: "linux",
  name: "Linux Commands",
  category: "Utilities",
  color: "#f59e0b",
  accentClass: "linux-accent",
  tagline:
    "Essential Linux shell commands for files, permissions, processes, networking, and systemd.",
  description:
    "Master the foundational GNU/Linux command line utilities used daily across servers, containers, and local development environments—from navigating filesystems and managing permissions to inspecting processes, logs, archives, and network sockets.",
  install: {
    windows: "wsl --install",
    mac: "brew install coreutils",
    linux: "Built-in (GNU Coreutils & Bash)",
  },
  visualConcept: {
    title: "Linux Shell Execution Pipeline",
    steps: [
      {
        name: "Command & Flags",
        desc: "Shell parses command name, short/long options (-la), and target arguments.",
        status: "modified",
      },
      {
        name: "Shell Expansion",
        desc: "Bash expands wildcards (*.log), variables ($HOME), and pipes (|).",
        status: "staged",
      },
      {
        name: "Kernel Syscalls",
        desc: "Binary invokes Linux kernel syscalls (open, read, fork, execve).",
        status: "committed",
      },
      {
        name: "Streams & Exit",
        desc: "Writes output to stdout/stderr and returns exit status (0 = success).",
        status: "remote",
      },
    ],
  },
  interactiveBuilder: {
    title: "Linux Command Builder",
    description:
      "Build and inspect common Linux commands for file listing, searching, permissions, archives, services, and system diagnostics.",
    options: [
      {
        id: "action",
        label: "Command Utility",
        type: "select",
        defaultValue: "ls",
        choices: [
          { value: "ls", label: "ls - List Directory Contents" },
          { value: "find", label: "find - Search Files & Directories" },
          { value: "grep", label: "grep - Search Text Inside Files" },
          { value: "chmod", label: "chmod - Change File Permissions" },
          { value: "tar", label: "tar - Compress / Extract Archives" },
          { value: "systemctl", label: "systemctl - Manage Systemd Services" },
          { value: "inspect", label: "System & Network Inspection (df/ps/ss)" },
        ],
      },
      {
        id: "targetPath",
        label: "Target Path",
        type: "text",
        defaultValue: "/var/www/app",
        condition: (opts) =>
          opts.action === "ls" ||
          opts.action === "find" ||
          opts.action === "grep" ||
          opts.action === "chmod",
      },
      {
        id: "lsFlags",
        label: "Listing Options",
        type: "select",
        defaultValue: "-lah",
        choices: [
          { value: "-lah", label: "-lah (Long, Hidden, Human sizes)" },
          { value: "-lt", label: "-lt (Sort by newest modified)" },
          { value: "-la", label: "-la (All files + permissions)" },
        ],
        condition: (opts) => opts.action === "ls",
      },
      {
        id: "findName",
        label: "Filename Pattern (-name)",
        type: "text",
        defaultValue: "*.log",
        condition: (opts) => opts.action === "find",
      },
      {
        id: "findType",
        label: "Entry Type (-type)",
        type: "select",
        defaultValue: "f",
        choices: [
          { value: "f", label: "f (Regular Files only)" },
          { value: "d", label: "d (Directories only)" },
          { value: "l", label: "l (Symbolic Links)" },
        ],
        condition: (opts) => opts.action === "find",
      },
      {
        id: "grepPattern",
        label: "Search Pattern",
        type: "text",
        defaultValue: "ERROR",
        condition: (opts) => opts.action === "grep",
      },
      {
        id: "grepIgnoreCase",
        label: "Case-Insensitive (-i)",
        type: "boolean",
        defaultValue: true,
        condition: (opts) => opts.action === "grep",
      },
      {
        id: "chmodMode",
        label: "Permission Mode",
        type: "select",
        defaultValue: "755",
        choices: [
          { value: "755", label: "755 (rwxr-xr-x - Executables/Dirs)" },
          { value: "644", label: "644 (rw-r--r-- - Standard Files)" },
          { value: "600", label: "600 (rw------- - Private Keys/Secrets)" },
          { value: "+x", label: "+x (Make Script Executable)" },
        ],
        condition: (opts) => opts.action === "chmod",
      },
      {
        id: "chmodRecursive",
        label: "Apply Recursively (-R)",
        type: "boolean",
        defaultValue: false,
        condition: (opts) => opts.action === "chmod",
      },
      {
        id: "tarOp",
        label: "Archive Operation",
        type: "select",
        defaultValue: "compress",
        choices: [
          { value: "compress", label: "Compress Directory (.tar.gz)" },
          { value: "extract", label: "Extract Archive (.tar.gz)" },
        ],
        condition: (opts) => opts.action === "tar",
      },
      {
        id: "tarArchive",
        label: "Archive File",
        type: "text",
        defaultValue: "backup.tar.gz",
        condition: (opts) => opts.action === "tar",
      },
      {
        id: "tarSource",
        label: "Target Directory / Destination",
        type: "text",
        defaultValue: "./project",
        condition: (opts) => opts.action === "tar",
      },
      {
        id: "serviceOp",
        label: "Service Action",
        type: "select",
        defaultValue: "status",
        choices: [
          { value: "status", label: "status (Check service state)" },
          { value: "restart", label: "restart (Restart service)" },
          { value: "start", label: "start (Start service)" },
          { value: "stop", label: "stop (Stop service)" },
          { value: "enable", label: "enable --now (Enable on boot)" },
        ],
        condition: (opts) => opts.action === "systemctl",
      },
      {
        id: "serviceName",
        label: "Service Name",
        type: "text",
        defaultValue: "nginx",
        condition: (opts) => opts.action === "systemctl",
      },
      {
        id: "inspectCmd",
        label: "Diagnostic Command",
        type: "select",
        defaultValue: "df",
        choices: [
          { value: "df", label: "df -h (Disk space usage)" },
          { value: "du", label: "du -sh * (Folder sizes)" },
          { value: "ps", label: "ps aux --sort=-%mem | head (Top RAM processes)" },
          { value: "ss", label: "ss -tulpn (Open listening ports)" },
          { value: "free", label: "free -h (Memory & swap usage)" },
        ],
        condition: (opts) => opts.action === "inspect",
      },
    ],
    generator: (opts) => {
      const targetPath = opts.targetPath || "/var/www/app";
      switch (opts.action) {
        case "ls": {
          const flags = opts.lsFlags || "-lah";
          return {
            command: `ls ${flags} ${targetPath}`,
            explanation: [
              { part: "ls", desc: "Lists directory contents." },
              {
                part: flags,
                desc:
                  flags === "-lah"
                    ? "Long format (-l), hidden dotfiles (-a), and human-readable file sizes (-h)."
                    : flags === "-lt"
                      ? "Long format (-l) sorted by modification time newest first (-t)."
                      : "Long format (-l) including hidden files (-a).",
              },
              { part: targetPath, desc: "Target directory path to list." },
            ],
          };
        }
        case "find": {
          const name = opts.findName || "*.log";
          const type = opts.findType || "f";
          return {
            command: `find ${targetPath} -type ${type} -name "${name}"`,
            explanation: [
              {
                part: `find ${targetPath}`,
                desc: "Recursively traverses the filesystem starting at the target directory.",
              },
              {
                part: `-type ${type}`,
                desc: `Filters results by type (${type === "f" ? "regular files" : type === "d" ? "directories" : "symbolic links"}).`,
              },
              {
                part: `-name "${name}"`,
                desc: "Matches entries whose filename matches the glob pattern.",
              },
            ],
          };
        }
        case "grep": {
          const pattern = opts.grepPattern || "ERROR";
          const flags = opts.grepIgnoreCase ? "-rni" : "-rn";
          return {
            command: `grep ${flags} "${pattern}" ${targetPath}`,
            explanation: [
              { part: "grep", desc: "Searches text streams or files for matching lines." },
              {
                part: flags,
                desc: opts.grepIgnoreCase
                  ? "Recursive (-r), print line numbers (-n), and ignore case (-i)."
                  : "Recursive (-r) and print line numbers (-n).",
              },
              { part: `"${pattern}"`, desc: "Text or regex pattern to match." },
              { part: targetPath, desc: "File or directory to search inside." },
            ],
          };
        }
        case "chmod": {
          const mode = opts.chmodMode || "755";
          const recFlag = opts.chmodRecursive ? "-R " : "";
          const explanation = [
            { part: "chmod", desc: "Changes file or directory access permissions." },
          ];
          if (opts.chmodRecursive) {
            explanation.push({
              part: "-R",
              desc: "Applies permission changes recursively to all nested files and folders.",
            });
          }
          explanation.push({
            part: mode,
            desc:
              mode === "755"
                ? "Owner rwx (7), group r-x (5), others r-x (5)."
                : mode === "644"
                  ? "Owner rw- (6), group r-- (4), others r-- (4)."
                  : mode === "600"
                    ? "Owner rw- (6) only; no access for group or others."
                    : "Adds execute permission (+x) to the target file.",
          });
          explanation.push({ part: targetPath, desc: "Target file or directory." });
          return {
            command: `chmod ${recFlag}${mode} ${targetPath}`,
            explanation,
          };
        }
        case "tar": {
          const archive = opts.tarArchive || "backup.tar.gz";
          const src = opts.tarSource || "./project";
          if (opts.tarOp === "extract") {
            return {
              command: `tar -xzvf ${archive} -C ${src}`,
              explanation: [
                { part: "tar", desc: "GNU tape archive utility." },
                {
                  part: "-xzvf",
                  desc: "Extract (-x), gzip decompress (-z), verbose (-v), archive file (-f).",
                },
                { part: archive, desc: "Path to the .tar.gz archive." },
                { part: `-C ${src}`, desc: "Destination directory to extract files into." },
              ],
            };
          }
          return {
            command: `tar -czvf ${archive} ${src}`,
            explanation: [
              { part: "tar", desc: "GNU tape archive utility." },
              {
                part: "-czvf",
                desc: "Create (-c), gzip compress (-z), verbose (-v), archive file (-f).",
              },
              { part: archive, desc: "Output compressed archive filename." },
              { part: src, desc: "Source file or directory to archive." },
            ],
          };
        }
        case "systemctl": {
          const op = opts.serviceOp || "status";
          const svc = opts.serviceName || "nginx";
          const needsSudo = op !== "status";
          const prefix = needsSudo ? "sudo " : "";
          return {
            command: `${prefix}systemctl ${op} ${svc}`,
            explanation: [
              ...(needsSudo
                ? [{ part: "sudo", desc: "Runs with superuser privileges required to modify services." }]
                : []),
              { part: "systemctl", desc: "Controls the systemd system and service manager." },
              { part: op, desc: `Executes the '${op}' operation on the unit.` },
              { part: svc, desc: "Systemd service unit name." },
            ],
          };
        }
        case "inspect": {
          switch (opts.inspectCmd) {
            case "du":
              return {
                command: "du -sh *",
                explanation: [
                  { part: "du", desc: "Estimates file and directory disk usage." },
                  { part: "-sh", desc: "Summary total per argument (-s) in human-readable units (-h)." },
                  { part: "*", desc: "Matches all entries in the current directory." },
                ],
              };
            case "ps":
              return {
                command: "ps aux --sort=-%mem | head -n 10",
                explanation: [
                  { part: "ps aux", desc: "Lists all running processes across all users with CPU/RAM stats." },
                  { part: "--sort=-%mem", desc: "Sorts processes descending by memory usage." },
                  { part: "| head -n 10", desc: "Shows only the top 10 lines." },
                ],
              };
            case "ss":
              return {
                command: "ss -tulpn",
                explanation: [
                  { part: "ss", desc: "Modern socket statistics tool (replaces netstat)." },
                  { part: "-tulpn", desc: "TCP (-t), UDP (-u), listening (-l), process (-p), numeric ports (-n)." },
                ],
              };
            case "free":
              return {
                command: "free -h",
                explanation: [
                  { part: "free", desc: "Displays amount of free and used memory in the system." },
                  { part: "-h", desc: "Prints sizes in human-readable format (Gi, Mi)." },
                ],
              };
            default:
              return {
                command: "df -h",
                explanation: [
                  { part: "df", desc: "Reports filesystem disk space usage." },
                  { part: "-h", desc: "Formats sizes in human-readable powers of 1024 (G, M)." },
                ],
              };
          }
        }
        default:
          return { command: "ls -lah", explanation: [] };
      }
    },
    simulatedOutput: (opts) => {
      const targetPath = opts.targetPath || "/var/www/app";
      switch (opts.action) {
        case "ls":
          return `total 48K
drwxr-xr-x  5 deploy deploy 4.0K Dec 09 14:10 \x1b[34m.\x1b[0m
drwxr-xr-x  3 root   root   4.0K Dec 01 09:00 \x1b[34m..\x1b[0m
-rw-r--r--  1 deploy deploy  412 Dec 09 12:22 .env
-rw-r--r--  1 deploy deploy 1.8K Dec 09 13:40 package.json
drwxr-xr-x  4 deploy deploy 4.0K Dec 09 14:05 \x1b[34msrc\x1b[0m
-rwxr-xr-x  1 deploy deploy  620 Dec 08 18:15 \x1b[32mdeploy.sh\x1b[0m`;
        case "find":
          return `${targetPath}/logs/access.log
${targetPath}/logs/error.log
${targetPath}/tmp/worker.log`;
        case "grep":
          return `${targetPath}/logs/error.log:42: [2026-12-09 14:12:08] \x1b[31m${opts.grepPattern || "ERROR"}\x1b[0m: Upstream timeout on /api/v1
${targetPath}/logs/error.log:89: [2026-12-09 14:15:31] \x1b[31m${opts.grepPattern || "ERROR"}\x1b[0m: Retrying connection pool...`;
        case "chmod":
          return `\x1b[32mPermissions updated (${opts.chmodMode || "755"}) for ${targetPath}\x1b[0m`;
        case "tar":
          return opts.tarOp === "extract"
            ? `project/\nproject/README.md\nproject/package.json\n\x1b[32mExtracted ${opts.tarArchive || "backup.tar.gz"} into ${opts.tarSource || "./project"}\x1b[0m`
            : `project/\nproject/README.md\nproject/package.json\n\x1b[32mCreated archive ${opts.tarArchive || "backup.tar.gz"} (142 KB)\x1b[0m`;
        case "systemctl": {
          const svc = opts.serviceName || "nginx";
          return opts.serviceOp === "status"
            ? `● ${svc}.service - A high performance web server
   Loaded: loaded (/lib/systemd/system/${svc}.service; enabled)
   Active: \x1b[32mactive (running)\x1b[0m since Wed 2026-12-09 08:10:12 UTC; 6h ago
 Main PID: 1428 (${svc})`
            : `\x1b[32mSystemd unit '${svc}.service' ${opts.serviceOp} completed successfully.\x1b[0m`;
        }
        case "inspect":
          switch (opts.inspectCmd) {
            case "du":
              return `124M\tdist\n428M\tnode_modules\n1.2M\tsrc\n8.0K\tpackage.json`;
            case "ps":
              return `USER       PID %CPU %MEM    VSZ   RSS COMMAND
node      2140  3.4 14.2 982400 291040 node server.js
postgres  1104  0.8  6.5 412300 133120 postgres: main
nginx     1428  0.2  1.1  56400  22400 nginx: worker process`;
            case "ss":
              return `Netid State  Local Address:Port  Process
tcp   LISTEN 0.0.0.0:22          users:(("sshd",pid=912,fd=3))
tcp   LISTEN 0.0.0.0:80          users:(("nginx",pid=1428,fd=6))
tcp   LISTEN 127.0.0.1:5432      users:(("postgres",pid=1104,fd=5))`;
            case "free":
              return `               total        used        free      shared  buff/cache   available
Mem:            15Gi       4.8Gi       6.2Gi       210Mi       4.5Gi        10Gi
Swap:          2.0Gi          0B       2.0Gi`;
            default:
              return `Filesystem      Size  Used Avail Use% Mounted on
/dev/nvme0n1p2  100G   38G   57G  40% /
tmpfs           7.8G  1.2M  7.8G   1% /dev/shm`;
          }
        default:
          return "";
      }
    },
  },
  cheatsheets: [
    {
      title: "Files & Navigation",
      icon: "📁",
      commands: [
        { cmd: "pwd", desc: "Print current working directory path." },
        { cmd: "ls -lah", desc: "List all files including hidden ones with human-readable sizes." },
        { cmd: "cd -", desc: "Switch back to the previous working directory." },
        { cmd: "mkdir -p app/src/utils", desc: "Create nested directories in one command." },
        { cmd: "cp -rv src/ backup/", desc: "Copy directories recursively with verbose output." },
        { cmd: "mv old.txt new.txt", desc: "Move or rename files and directories." },
        { cmd: "rm -rf build/", desc: "Forcefully remove a directory and all its contents." },
        { cmd: "ln -s /opt/app/bin /usr/local/bin/app", desc: "Create a symbolic link." },
      ],
    },
    {
      title: "Viewing & Text Processing",
      icon: "📄",
      commands: [
        { cmd: "cat -n config.yml", desc: "Display file contents with line numbers." },
        { cmd: "tail -f /var/log/syslog", desc: "Stream live log lines as they are appended." },
        { cmd: "head -n 20 data.csv", desc: "View the first 20 lines of a file." },
        { cmd: "grep -rni \"error\" ./logs", desc: "Recursively search for text ignoring case with line numbers." },
        { cmd: "find . -type f -name \"*.js\"", desc: "Find all JavaScript files under the current directory." },
        { cmd: "wc -l *.log", desc: "Count lines across matching log files." },
        { cmd: "sort file.txt | uniq -c", desc: "Sort lines and count unique occurrences." },
        { cmd: "sed -i 's/old/new/g' file.txt", desc: "Replace all occurrences of text in-place." },
      ],
    },
    {
      title: "Permissions & Ownership",
      icon: "🔐",
      commands: [
        { cmd: "chmod +x script.sh", desc: "Make a shell script executable." },
        { cmd: "chmod 755 /var/www/app", desc: "Set rwxr-xr-x permissions on directories/executables." },
        { cmd: "chmod 600 ~/.ssh/id_ed25519", desc: "Restrict private SSH key to owner read/write only." },
        { cmd: "sudo chown -R www-data:www-data /var/www", desc: "Change owner and group recursively." },
        { cmd: "id", desc: "Display current user UID, GID, and group memberships." },
        { cmd: "sudo -i", desc: "Start an interactive root login shell." },
      ],
    },
    {
      title: "Processes & System Health",
      icon: "⚙️",
      commands: [
        { cmd: "ps aux | grep node", desc: "Find running processes matching a name." },
        { cmd: "htop", desc: "Interactive real-time CPU, RAM, and process monitor." },
        { cmd: "kill -9 <PID>", desc: "Force terminate a process immediately by PID." },
        { cmd: "df -h", desc: "Check mounted filesystem disk space usage." },
        { cmd: "du -sh *", desc: "Show disk space used by each folder in the current path." },
        { cmd: "free -h", desc: "Check RAM and swap memory utilization." },
        { cmd: "uname -a", desc: "Print Linux kernel version and machine architecture." },
      ],
    },
    {
      title: "Archives, SSH & Networking",
      icon: "🌐",
      commands: [
        { cmd: "tar -czvf backup.tar.gz ./app", desc: "Compress a folder into a gzipped tarball." },
        { cmd: "tar -xzvf backup.tar.gz -C /opt", desc: "Extract a .tar.gz archive to a target directory." },
        { cmd: "ssh user@192.168.1.50", desc: "Connect securely to a remote Linux server." },
        { cmd: "scp file.zip user@host:/tmp/", desc: "Copy files over SSH to a remote host." },
        { cmd: "rsync -avz ./dist/ user@host:/var/www/", desc: "Sync files efficiently over SSH with compression." },
        { cmd: "ss -tulpn", desc: "List all listening TCP/UDP ports and their processes." },
        { cmd: "ip addr show", desc: "Inspect network interfaces and IP addresses." },
      ],
    },
    {
      title: "Services & Logs (systemd)",
      icon: "🛠️",
      commands: [
        { cmd: "systemctl status nginx", desc: "Check status, PID, and recent logs of a service." },
        { cmd: "sudo systemctl restart nginx", desc: "Restart a running systemd service." },
        { cmd: "sudo systemctl enable --now docker", desc: "Start a service now and enable it at boot." },
        { cmd: "journalctl -u nginx -f", desc: "Follow live systemd logs for a specific service." },
        { cmd: "journalctl -p err -b", desc: "Show error-level logs from the current boot." },
        { cmd: "crontab -e", desc: "Edit scheduled cron jobs for the current user." },
      ],
    },
  ],
};
