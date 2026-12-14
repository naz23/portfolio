const SCHEMATICS = {
  'shop-integration': {
    badge: 'CLOUDFLARE WORKERS + IFRAME + WHATSAPP',
    nodes: [
      { label: 'Shop Landing', sub: 'Workers · SEO/GEO', tone: 'cyan' },
      { label: 'NZPrintFlow', sub: 'Quote Iframe API', tone: 'signal' },
      { label: 'Lead Capture', sub: 'WhatsApp Flow', tone: 'amber' },
    ],
  },
  'saas-platform': {
    badge: 'MULTI-TENANT PRINT SAAS',
    nodes: [
      { label: '20+ Print Shops', sub: 'Per-Tenant Portals', tone: 'cyan' },
      { label: 'Core Engine', sub: 'TrueCost · Stock', tone: 'signal' },
      { label: 'Embeddable UI', sub: 'Shop Quote Iframe', tone: 'amber' },
    ],
  },
  'aiot-platform': {
    badge: 'MULTI-PROTOCOL AIOT ENGINE',
    nodes: [
      { label: 'Field Devices', sub: 'MQTT · CoAP · BLE', tone: 'amber' },
      { label: 'Favoriot Core', sub: 'REST · WS · MCP', tone: 'cyan' },
      { label: 'AI & Middleware', sub: 'ML · LLM · SMS/Pay', tone: 'signal' },
    ],
  },
  'cctv-yolo': {
    badge: 'ZERO-HARDWARE-SWAP EDGE VISION',
    nodes: [
      { label: 'Legacy CCTV', sub: 'Existing RTSP', tone: 'amber' },
      { label: 'YOLO Node', sub: 'Edge Inference', tone: 'signal' },
      { label: 'Alert Sink', sub: 'Webhooks & UI', tone: 'cyan' },
    ],
  },
  geotracking: {
    badge: 'LOW-LATENCY LOCATION PIPELINE',
    nodes: [
      { label: 'Mobile Telemetry', sub: 'GPS Coordinates', tone: 'amber' },
      { label: 'Geo Engine', sub: 'Zones & State', tone: 'cyan' },
      { label: 'Push Fan-Out', sub: 'Instant Alerts', tone: 'signal' },
    ],
  },
  'mesh-security': {
    badge: 'IEEE 6LoWPAN + FLOOD MESH',
    nodes: [
      { label: 'Xbee / LPC1768', sub: 'Sensor Mesh', tone: 'amber' },
      { label: 'CHA-IDS Filter', sub: 'Header Analyzer', tone: 'signal' },
      { label: 'Alert Gateway', sub: 'Mobile Telemetry', tone: 'cyan' },
    ],
  },
};

export default function CaseSchematic({ type }) {
  const cfg = SCHEMATICS[type] || SCHEMATICS['aiot-platform'];
  const boxW = 114;
  const xs = [12, 153, 294];

  return (
    <div className="case-schematic" aria-hidden="true">
      <div className="schematic-bar mono">
        <span className="schematic-dot"></span>
        <span>{cfg.badge}</span>
      </div>
      <svg viewBox="0 0 420 96" className="schematic-svg" role="presentation">
        <line x1="126" y1="48" x2="153" y2="48" className="sch-link" />
        <polygon points="150,44 156,48 150,52" className="sch-arrow" />
        <line x1="267" y1="48" x2="294" y2="48" className="sch-link" />
        <polygon points="291,44 297,48 291,52" className="sch-arrow" />

        {cfg.nodes.map((node, i) => {
          const x = xs[i];
          return (
            <g key={node.label} transform={`translate(${x}, 18)`}>
              <rect width={boxW} height="60" rx="7" className={`sch-box tone-${node.tone}`} />
              <rect width="4" height="44" y="8" rx="2" className={`sch-bar tone-${node.tone}`} />
              <text x="12" y="27" className="sch-title">{node.label}</text>
              <text x="12" y="45" className="sch-sub">{node.sub}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
