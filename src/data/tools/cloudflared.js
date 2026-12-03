export const cloudflared = {
  id: "cloudflared",
  name: "Cloudflared",
  category: "Utilities",
  color: "#f38020",
  accentClass: "cloudflared-accent",
  github: "https://github.com/cloudflare/cloudflared",
  tagline:
    "Expose local servers and private networks securely via Cloudflare Tunnel.",
  description:
    "cloudflared is Cloudflare's official tunneling daemon. It establishes outbound-only encrypted connections from your local machine or origin server to Cloudflare's global edge, allowing you to share localhost apps over HTTPS, route custom domains, and secure private TCP services without opening firewall ports.",
  install: {
    windows: "winget install Cloudflare.cloudflared",
    mac: "brew install cloudflared",
    linux:
      "curl -L https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64.deb -o cloudflared.deb && sudo dpkg -i cloudflared.deb",
  },
  visualConcept: {
    title: "Cloudflare Tunnel Lifecycle",
    steps: [
      {
        name: "Local Service",
        desc: "Your app listens locally (e.g. localhost:3000) with no open inbound firewall ports.",
        status: "modified",
      },
      {
        name: "Outbound Tunnel",
        desc: "cloudflared opens encrypted outbound connections to Cloudflare's nearest edge.",
        status: "staged",
      },
      {
        name: "Edge Routing",
        desc: "Cloudflare maps traffic via a trycloudflare.com URL or your custom DNS CNAME.",
        status: "committed",
      },
      {
        name: "Public HTTPS",
        desc: "Users reach your service globally with automatic TLS and DDoS protection.",
        status: "remote",
      },
    ],
  },
  interactiveBuilder: {
    title: "Cloudflared Tunnel Builder",
    description:
      "Configure Quick Tunnels, create and route persistent named tunnels, or proxy private TCP services.",
    options: [
      {
        id: "action",
        label: "Tunnel Action",
        type: "select",
        defaultValue: "quick-tunnel",
        choices: [
          { value: "quick-tunnel", label: "Quick Tunnel (Temporary Public URL)" },
          { value: "login", label: "Authenticate Account (tunnel login)" },
          { value: "create", label: "Create Named Tunnel" },
          { value: "route-dns", label: "Route Custom Domain (DNS CNAME)" },
          { value: "run-named", label: "Run Named Tunnel" },
          { value: "run-token", label: "Run Tunnel with Token" },
          { value: "access-tcp", label: "Proxy Private TCP Service (Access)" },
        ],
      },
      {
        id: "localUrl",
        label: "Local Origin URL (--url)",
        type: "text",
        defaultValue: "http://localhost:3000",
        condition: (opts) =>
          opts.action === "quick-tunnel" || opts.action === "run-named",
      },
      {
        id: "tunnelName",
        label: "Tunnel Name",
        type: "text",
        defaultValue: "my-tunnel",
        condition: (opts) =>
          opts.action === "create" ||
          opts.action === "route-dns" ||
          opts.action === "run-named",
      },
      {
        id: "hostname",
        label: "Public Hostname / Domain",
        type: "text",
        defaultValue: "app.example.com",
        condition: (opts) =>
          opts.action === "route-dns" || opts.action === "access-tcp",
      },
      {
        id: "accessDest",
        label: "Local Listen Address (--url)",
        type: "text",
        defaultValue: "localhost:2222",
        condition: (opts) => opts.action === "access-tcp",
      },
      {
        id: "token",
        label: "Tunnel Connector Token (--token)",
        type: "text",
        defaultValue: "eyJhIjoi...",
        condition: (opts) => opts.action === "run-token",
      },
      {
        id: "protocol",
        label: "Transport Protocol (--protocol)",
        type: "select",
        defaultValue: "",
        choices: [
          { value: "", label: "Auto (Default QUIC/HTTP2 fallback)" },
          { value: "quic", label: "QUIC (UDP, fastest)" },
          { value: "http2", label: "HTTP/2 (TCP, firewall-friendly)" },
        ],
        condition: (opts) =>
          opts.action === "quick-tunnel" ||
          opts.action === "run-named" ||
          opts.action === "run-token",
      },
      {
        id: "noTlsVerify",
        label: "Skip Local TLS Verification (--no-tls-verify)",
        type: "boolean",
        defaultValue: false,
        condition: (opts) =>
          opts.action === "quick-tunnel" || opts.action === "run-named",
      },
    ],
    generator: (opts) => {
      const localUrl = opts.localUrl || "http://localhost:3000";
      const tunnelName = opts.tunnelName || "my-tunnel";
      const hostname = opts.hostname || "app.example.com";
      const accessDest = opts.accessDest || "localhost:2222";
      const token = opts.token || "eyJhIjoi...";
      const protocolFlag = opts.protocol ? ` --protocol ${opts.protocol}` : "";
      const tlsFlag = opts.noTlsVerify ? " --no-tls-verify" : "";

      const addTransportExplanation = (explanation) => {
        if (opts.protocol) {
          explanation.push({
            part: `--protocol ${opts.protocol}`,
            desc:
              opts.protocol === "quic"
                ? "Forces UDP-based QUIC transport between cloudflared and Cloudflare's edge."
                : "Forces TCP-based HTTP/2 transport, useful when outbound UDP is blocked.",
          });
        }
        if (opts.noTlsVerify) {
          explanation.push({
            part: "--no-tls-verify",
            desc: "Disables TLS certificate verification for self-signed local HTTPS origins.",
          });
        }
      };

      switch (opts.action) {
        case "quick-tunnel": {
          const explanation = [
            {
              part: "cloudflared tunnel",
              desc: "Invokes the Cloudflare Tunnel subcommand.",
            },
            {
              part: `--url ${localUrl}`,
              desc: "Points the temporary public trycloudflare.com URL to your local server.",
            },
          ];
          addTransportExplanation(explanation);
          return {
            command: `cloudflared tunnel --url ${localUrl}${tlsFlag}${protocolFlag}`,
            explanation,
          };
        }
        case "login":
          return {
            command: "cloudflared tunnel login",
            explanation: [
              {
                part: "cloudflared tunnel login",
                desc: "Opens a browser prompt to authorize your account and saves cert.pem to ~/.cloudflared/.",
              },
            ],
          };
        case "create":
          return {
            command: `cloudflared tunnel create ${tunnelName}`,
            explanation: [
              {
                part: "cloudflared tunnel create",
                desc: "Registers a new persistent tunnel and writes its credentials JSON locally.",
              },
              {
                part: tunnelName,
                desc: "Human-readable name assigned to the new tunnel.",
              },
            ],
          };
        case "route-dns":
          return {
            command: `cloudflared tunnel route dns ${tunnelName} ${hostname}`,
            explanation: [
              {
                part: "cloudflared tunnel route dns",
                desc: "Creates a proxied CNAME DNS record in your Cloudflare zone pointing to the tunnel.",
              },
              {
                part: tunnelName,
                desc: "Target tunnel name or UUID receiving the traffic.",
              },
              {
                part: hostname,
                desc: "Public domain or subdomain mapped to this tunnel.",
              },
            ],
          };
        case "run-named": {
          const explanation = [
            {
              part: "cloudflared tunnel run",
              desc: "Starts the tunnel connector and establishes persistent edge connections.",
            },
            {
              part: `--url ${localUrl}`,
              desc: "Forwards incoming tunnel requests to the specified local origin URL.",
            },
          ];
          addTransportExplanation(explanation);
          explanation.push({
            part: tunnelName,
            desc: "Name or UUID of the tunnel to execute.",
          });
          return {
            command: `cloudflared tunnel run --url ${localUrl}${tlsFlag}${protocolFlag} ${tunnelName}`,
            explanation,
          };
        }
        case "run-token": {
          const explanation = [
            {
              part: "cloudflared tunnel run",
              desc: "Starts a remotely managed Cloudflare Zero Trust tunnel connector.",
            },
            {
              part: `--token ${token}`,
              desc: "Connector token from the Cloudflare Zero Trust dashboard (no local credentials file needed).",
            },
          ];
          if (opts.protocol) {
            explanation.push({
              part: `--protocol ${opts.protocol}`,
              desc: `Uses ${opts.protocol.toUpperCase()} for the edge tunnel connection.`,
            });
          }
          return {
            command: `cloudflared tunnel run${protocolFlag} --token ${token}`,
            explanation,
          };
        }
        case "access-tcp":
          return {
            command: `cloudflared access tcp --hostname ${hostname} --url ${accessDest}`,
            explanation: [
              {
                part: "cloudflared access tcp",
                desc: "Listens locally and tunnels TCP traffic (SSH, Postgres, RDP) through Cloudflare Access.",
              },
              {
                part: `--hostname ${hostname}`,
                desc: "Zero Trust Access hostname protecting the remote service.",
              },
              {
                part: `--url ${accessDest}`,
                desc: "Local host and port where client apps connect.",
              },
            ],
          };
        default:
          return {
            command: "cloudflared tunnel --url http://localhost:3000",
            explanation: [],
          };
      }
    },
    simulatedOutput: (opts) => {
      const localUrl = opts.localUrl || "http://localhost:3000";
      const tunnelName = opts.tunnelName || "my-tunnel";
      const hostname = opts.hostname || "app.example.com";
      const accessDest = opts.accessDest || "localhost:2222";
      const proto = (opts.protocol || "quic").toLowerCase();

      switch (opts.action) {
        case "quick-tunnel":
          return `2026-12-02T12:00:01Z INF Thank you for trying Cloudflare Tunnel. Doing so, without a Cloudflare account, is a short-lived solution.
2026-12-02T12:00:01Z INF Requesting new quick Tunnel on trycloudflare.com...
2026-12-02T12:00:03Z INF +--------------------------------------------------------------------------------------------+
2026-12-02T12:00:03Z INF |  Your quick Tunnel has been created! Visit it at (it may take some time to be reachable):  |
2026-12-02T12:00:03Z INF |  \x1b[36mhttps://rapid-cloud-edge-4821.trycloudflare.com\x1b[0m                                          |
2026-12-02T12:00:03Z INF +--------------------------------------------------------------------------------------------+
2026-12-02T12:00:04Z INF Registered tunnel connection connIndex=0 connection=7a91c3e2 location=bom02 protocol=${proto}
\x1b[32mProxying traffic -> ${localUrl}\x1b[0m`;
        case "login":
          return `Please open the following URL and log in with your Cloudflare account:

\x1b[36mhttps://dash.cloudflare.com/argotunnel?aud=&callback=https%3A%2F%2Flogin.cloudflareaccess.org%2F...\x1b[0m

Leave cloudflared running to download the cert automatically.
\x1b[32mYou have successfully logged in.\x1b[0m
If you wish to copy your credentials to a server, they have been saved to:
~/.cloudflared/cert.pem`;
        case "create":
          return `Tunnel credentials written to ~/.cloudflared/9f2c8b14-3e7a-4b8d-a12c-5d6e7f8a9b0c.json.
\x1b[32mCreated tunnel ${tunnelName} with id 9f2c8b14-3e7a-4b8d-a12c-5d6e7f8a9b0c\x1b[0m`;
        case "route-dns":
          return `2026-12-02T12:00:02Z INF Added CNAME ${hostname} which will route to this tunnel tunnelID=9f2c8b14-3e7a-4b8d-a12c-5d6e7f8a9b0c
\x1b[32mDNS route active: https://${hostname} -> ${tunnelName}\x1b[0m`;
        case "run-named":
          return `2026-12-02T12:00:01Z INF Starting tunnel tunnelID=9f2c8b14-3e7a-4b8d-a12c-5d6e7f8a9b0c
2026-12-02T12:00:01Z INF Version 2026.x.x
2026-12-02T12:00:02Z INF Registered tunnel connection connIndex=0 connection=c12a8e11 location=sin04 protocol=${proto}
2026-12-02T12:00:02Z INF Registered tunnel connection connIndex=1 connection=d45f9b20 location=bom02 protocol=${proto}
\x1b[32mTunnel "${tunnelName}" online -> ${localUrl}\x1b[0m`;
        case "run-token":
          return `2026-12-02T12:00:01Z INF Starting tunnel using remote token configuration
2026-12-02T12:00:02Z INF Registered tunnel connection connIndex=0 connection=a83e4f91 location=del01 protocol=${proto}
2026-12-02T12:00:02Z INF Registered tunnel connection connIndex=1 connection=b94c2d10 location=bom02 protocol=${proto}
\x1b[32mRemote Zero Trust connector active.\x1b[0m`;
        case "access-tcp":
          return `2026-12-02T12:00:01Z INF Start Websocket listener host=${accessDest}
\x1b[32mForwarding ${accessDest} <-> https://${hostname} via Cloudflare Access\x1b[0m`;
        default:
          return "cloudflared version 2026.x.x";
      }
    },
  },
  cheatsheets: [
    {
      title: "Quick Tunnels (No Account)",
      icon: "⚡",
      commands: [
        {
          cmd: "cloudflared tunnel --url http://localhost:3000",
          desc: "Expose a local HTTP server instantly on a temporary trycloudflare.com URL.",
        },
        {
          cmd: "cloudflared tunnel --url https://localhost:8443 --no-tls-verify",
          desc: "Tunnel a local HTTPS origin using a self-signed TLS certificate.",
        },
        {
          cmd: "cloudflared tunnel --url http://localhost:8080 --protocol http2",
          desc: "Force HTTP/2 over TCP when outbound UDP/QUIC traffic is blocked.",
        },
      ],
    },
    {
      title: "Named Tunnels & DNS",
      icon: "🌐",
      commands: [
        {
          cmd: "cloudflared tunnel login",
          desc: "Authenticate cloudflared with your Cloudflare account via browser.",
        },
        {
          cmd: "cloudflared tunnel create <name>",
          desc: "Create a persistent named tunnel and generate its local credentials JSON.",
        },
        {
          cmd: "cloudflared tunnel route dns <name> <hostname>",
          desc: "Create a Cloudflare DNS CNAME record pointing a subdomain to the tunnel.",
        },
        {
          cmd: "cloudflared tunnel run <name>",
          desc: "Run a named tunnel using ingress rules in ~/.cloudflared/config.yml.",
        },
      ],
    },
    {
      title: "Management & Services",
      icon: "🛠️",
      commands: [
        {
          cmd: "cloudflared tunnel list",
          desc: "List all tunnels in your account with IDs and active connector counts.",
        },
        {
          cmd: "cloudflared tunnel info <name>",
          desc: "Inspect active connectors, edge data centers, and versions for a tunnel.",
        },
        {
          cmd: "cloudflared tunnel delete <name>",
          desc: "Delete an inactive named tunnel from your Cloudflare account.",
        },
        {
          cmd: "cloudflared service install",
          desc: "Install cloudflared as an OS background service (systemd / launchd / Windows).",
        },
      ],
    },
    {
      title: "Zero Trust Access & Updates",
      icon: "🔐",
      commands: [
        {
          cmd: "cloudflared access tcp --hostname db.example.com --url localhost:5432",
          desc: "Proxy a private TCP service (SSH, Postgres, RDP) through Cloudflare Access.",
        },
        {
          cmd: "cloudflared access login https://app.example.com",
          desc: "Authenticate with Cloudflare Access and obtain a CLI JWT token.",
        },
        {
          cmd: "cloudflared update",
          desc: "Update the cloudflared binary to the latest official release.",
        },
      ],
    },
  ],
};
