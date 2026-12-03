import { cn } from '@/lib/utils';

const TENANTS = [
  { id: 'a', x: 10, label: 'tenant_a', path: 'M200 50 Q200 75 65 100' },
  { id: 'b', x: 145, label: 'tenant_b', path: 'M200 50 V100' },
  { id: 'c', x: 280, label: 'tenant_c', path: 'M200 50 Q200 75 335 100' },
];

/**
 * The gateway → tenant sketch from the LinkedIn banner. Lines draw in on load
 * and orange "requests" flow from the gateway to each isolated tenant.
 */
const ArchitectureDiagram: React.FC<{
  className?: string;
  idPrefix?: string;
}> = ({ className, idPrefix = 'hero' }) => (
  <svg
    viewBox="0 0 400 150"
    className={cn('h-auto w-full', className)}
    role="img"
    aria-label="Diagram: a gateway routing requests to three isolated tenants"
  >
    <g
      className="draw stroke-line"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    >
      <rect x="140" y="6" width="120" height="44" rx="10" />
      {TENANTS.map((t, i) => (
        <g
          key={t.id}
          style={{ '--d': `${500 + i * 150}ms` } as React.CSSProperties}
        >
          <path id={`${idPrefix}-route-${t.id}`} d={t.path} />
          <rect x={t.x} y="100" width="110" height="40" rx="10" />
        </g>
      ))}
    </g>

    <g
      className="fill-muted-foreground font-mono"
      fontSize="15"
      textAnchor="middle"
    >
      <text x="200" y="33">
        gateway
      </text>
      {TENANTS.map(t => (
        <text key={t.id} x={t.x + 55} y="125">
          {t.label}
        </text>
      ))}
    </g>

    <g className="fill-primary">
      <circle className="node-pulse" cx="140" cy="28" r="4" />
      <circle
        className="node-pulse"
        style={{ animationDelay: '1.5s' }}
        cx="260"
        cy="28"
        r="4"
      />
      {TENANTS.map((t, i) => (
        <circle key={t.id} r="3.5" opacity="0">
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            keyTimes="0;0.15;0.85;1"
            dur="2.4s"
            begin={`${1.6 + i * 0.8}s`}
            repeatCount="indefinite"
          />
          <animateMotion
            dur="2.4s"
            begin={`${1.6 + i * 0.8}s`}
            repeatCount="indefinite"
            keyPoints="0;1"
            keyTimes="0;1"
            calcMode="spline"
            keySplines="0.4 0 0.2 1"
          >
            <mpath href={`#${idPrefix}-route-${t.id}`} />
          </animateMotion>
        </circle>
      ))}
    </g>
  </svg>
);

export default ArchitectureDiagram;
