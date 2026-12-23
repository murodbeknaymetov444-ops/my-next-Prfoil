import { motion } from 'motion/react'

const EASE = [0.16, 1, 0.3, 1]

function HtmlVisual() {
  const lines = ['<section class="hero">', '  <h1>NAYMETOV</h1>', '  <p>frontend</p>', '</section>']
  const tags = ['header', 'main', 'article', 'footer']

  return (
    <div className="sv sv--html">
      <div className="sv__code mono">
        {lines.map((line, index) => (
          <motion.span
            key={line}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.06 * index, duration: 0.5, ease: EASE }}
          >
            {line}
          </motion.span>
        ))}
      </div>
      <div className="sv__tags">
        {tags.map((tag, index) => (
          <motion.span
            className="sv__tag mono"
            key={tag}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 + 0.07 * index, duration: 0.5, ease: EASE }}
          >
            {tag}
          </motion.span>
        ))}
      </div>
    </div>
  )
}

function CssVisual() {
  return (
    <div className="sv sv--css">
      <div className="sv-grid" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, index) => (
          <span
            className="sv-grid__cell"
            key={index}
            style={{ animationDelay: `${index * 0.16}s` }}
          />
        ))}
      </div>
      <div className="sv__code mono">
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
          display: grid;
        </motion.span>
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.1 }}>
          grid-template-columns: repeat(3, 1fr);
        </motion.span>
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.2 }}>
          gap: clamp(4px, 1vw, 10px);
        </motion.span>
      </div>
    </div>
  )
}

function JsVisual() {
  const lines = [
    <>
      <span className="sv__kw">const</span> stack = [<span className="sv__str">'HTML'</span>,{' '}
      <span className="sv__str">'CSS'</span>, <span className="sv__str">'JS'</span>];
    </>,
    <>
      <span className="sv__kw">const</span> build = (item) =&gt; item.<span className="sv__fn">toUpperCase</span>();
    </>,
    <>
      stack.<span className="sv__fn">map</span>(build);
    </>
  ]

  return (
    <div className="sv sv--js">
      <div className="sv__code mono">
        {lines.map((line, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.08 * index, duration: 0.5, ease: EASE }}
          >
            {line}
          </motion.span>
        ))}
        <span className="sv__caret" aria-hidden="true" />
      </div>
      <div className="sv__loop mono" aria-hidden="true">
        {['stack', 'event loop', 'render'].map((item, index) => (
          <motion.span
            key={item}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.1, duration: 0.45, ease: EASE }}
          >
            {index > 0 ? <i>→</i> : null}
            {item}
          </motion.span>
        ))}
      </div>
    </div>
  )
}

function ReactVisual() {
  const nodes = [
    { x: 110, label: 'App' },
    { x: 10, label: 'Hero' },
    { x: 110, label: 'Skills' },
    { x: 210, label: 'Contact' }
  ]

  return (
    <div className="sv sv--react">
      <svg className="sv-tree" viewBox="0 0 280 122" aria-hidden="true" focusable="false">
        <motion.path
          d="M140 30 V54 M40 54 H240 M40 54 V80 M140 54 V80 M240 54 V80"
          fill="none"
          stroke="rgba(245,245,245,0.28)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: EASE }}
        />
        {nodes.map((node, index) => (
          <motion.g
            key={node.label}
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.12 + index * 0.11, duration: 0.5, ease: EASE }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          >
            <rect
              x={node.x}
              y={index === 0 ? 6 : 80}
              width="60"
              height="24"
              rx="2"
              fill={index === 0 ? 'rgba(245,245,245,0.96)' : 'rgba(245,245,245,0.04)'}
              stroke="rgba(245,245,245,0.3)"
            />
            <text
              x={node.x + 30}
              y={index === 0 ? 21 : 95}
              textAnchor="middle"
              fontSize="9"
              fontFamily="var(--font-mono)"
              letterSpacing="0.04em"
              fill={index === 0 ? '#080808' : '#858585'}
            >
              {node.label}
            </text>
          </motion.g>
        ))}
        <motion.circle
          cx="140"
          cy="54"
          r="2.5"
          fill="#F5F5F5"
          animate={{ opacity: [0.25, 1, 0.25], scale: [1, 1.4, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        />
      </svg>
      <span className="sv__caption mono">render → diff → commit</span>
    </div>
  )
}

function GitVisual() {
  const commits = [
    { x: 34, y: 62, branch: false },
    { x: 86, y: 62, branch: false },
    { x: 140, y: 62, branch: false },
    { x: 188, y: 32, branch: true },
    { x: 228, y: 32, branch: true },
    { x: 236, y: 62, branch: false }
  ]

  return (
    <div className="sv sv--git">
      <svg className="sv-git" viewBox="0 0 280 122" aria-hidden="true" focusable="false">
        <motion.path
          d="M34 62 H236"
          fill="none"
          stroke="rgba(245,245,245,0.28)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, ease: EASE }}
        />
        <motion.path
          d="M86 62 C120 62 140 32 168 32 H228"
          fill="none"
          stroke="rgba(245,245,245,0.5)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
        />
        {commits.map((commit, index) => (
          <motion.circle
            key={`${commit.x}-${commit.y}`}
            cx={commit.x}
            cy={commit.y}
            r={commit.branch ? 3.5 : 4.5}
            fill={commit.branch ? '#080808' : '#F5F5F5'}
            stroke="#F5F5F5"
            strokeWidth="1"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.18 + index * 0.1, duration: 0.4, ease: EASE }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          />
        ))}
        <text x="34" y="86" fontSize="9" fontFamily="var(--font-mono)" fill="#858585" textAnchor="middle">
          main
        </text>
        <text x="228" y="20" fontSize="9" fontFamily="var(--font-mono)" fill="#F5F5F5" textAnchor="middle">
          feature
        </text>
      </svg>
      <div className="sv__code mono">
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.4 }}>
          $ git commit -m "init"
        </motion.span>
      </div>
    </div>
  )
}

function ViteVisual() {
  return (
    <div className="sv sv--vite">
      <div className="sv-bolt-wrap">
        <svg className="sv-bolt" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <motion.path
            d="M37 4 L14 36 H29.5 L26 60 L50 26 H34 Z"
            fill="rgba(245,245,245,0.08)"
            stroke="#F5F5F5"
            strokeWidth="1.4"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1, ease: EASE }}
          />
        </svg>
        <motion.span
          className="sv-bolt__glow"
          animate={{ opacity: [0.15, 0.5, 0.15], scale: [0.9, 1.1, 0.9] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        />
      </div>
      <div className="sv__bars">
        {[0, 1, 2].map((index) => (
          <div className="sv__bar" key={index}>
            <span className="mono">{['dev', 'hmr', 'build'][index]}</span>
            <i
              className="sv__bar-fill"
              style={{ animationDelay: `${index * 0.3}s`, animationDuration: `${1.4 + index * 0.5}s` }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

const VISUALS = {
  html: HtmlVisual,
  css: CssVisual,
  js: JsVisual,
  react: ReactVisual,
  git: GitVisual,
  vite: ViteVisual
}

export default function SkillVisual({ id }) {
  const Visual = VISUALS[id]
  if (!Visual) return null
  return (
    <div className="skill-visual">
      <Visual />
    </div>
  )
}
