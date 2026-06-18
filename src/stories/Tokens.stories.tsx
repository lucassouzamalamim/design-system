import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Forge UI / Tokens',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'Visual reference for all design tokens: colours, typography, spacing, and radii.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

/* ─── Colour swatches ──────────────────────────────────────────────────────── */
const PALETTE = [
  { name: 'bg', var: '--bg', label: 'Background' },
  { name: 'surface', var: '--surface', label: 'Surface' },
  { name: 'ink', var: '--ink', label: 'Ink' },
  { name: 'muted', var: '--muted', label: 'Muted' },
  { name: 'border', var: '--border-color', label: 'Border' },
  { name: 'primary', var: '--primary', label: 'Primary (Cobalt)' },
  { name: 'accent', var: '--accent', label: 'Accent (Coral)' },
  { name: 'positive', var: '--positive', label: 'Positive' },
  { name: 'negative', var: '--negative', label: 'Negative' },
  { name: 'warning', var: '--warning', label: 'Warning' },
];

function Swatch({ name, cssVar, label }: { name: string; cssVar: string; label: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div
        style={{
          width: '100%',
          height: 64,
          borderRadius: 6,
          background: `var(${cssVar})`,
          border: '1px solid var(--border-color)',
        }}
      />
      <div>
        <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)', margin: 0, lineHeight: 1.3 }}>
          {label}
        </p>
        <p style={{ fontSize: 11, color: 'var(--muted)', margin: 0, fontFamily: 'IBM Plex Mono, monospace' }}>
          var({cssVar})
        </p>
        <p style={{ fontSize: 11, color: 'var(--muted)', margin: 0, fontFamily: 'IBM Plex Mono, monospace' }}>
          {name}
        </p>
      </div>
    </div>
  );
}

export const Colours: Story = {
  render: () => (
    <div>
      <h2 style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontSize: 24, fontWeight: 700, color: 'var(--ink)', marginBottom: 24, letterSpacing: '-0.03em' }}>
        Colour Tokens
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 16 }}>
        {PALETTE.map((c) => (
          <Swatch key={c.name} name={c.name} cssVar={c.var} label={c.label} />
        ))}
      </div>
    </div>
  ),
};

/* ─── Typography ───────────────────────────────────────────────────────────── */
const TYPE_SCALE = [
  { label: 'Display 4xl', size: '3.052rem', weight: 800, font: 'Cabinet Grotesk', tracking: '-0.04em' },
  { label: 'Display 3xl', size: '2.441rem', weight: 800, font: 'Cabinet Grotesk', tracking: '-0.03em' },
  { label: 'Heading 2xl', size: '1.953rem', weight: 700, font: 'Cabinet Grotesk', tracking: '-0.02em' },
  { label: 'Heading xl', size: '1.563rem', weight: 700, font: 'Cabinet Grotesk', tracking: '-0.02em' },
  { label: 'Heading lg', size: '1.25rem', weight: 600, font: 'General Sans', tracking: '-0.01em' },
  { label: 'Body base', size: '1rem', weight: 400, font: 'General Sans', tracking: '0' },
  { label: 'Body sm', size: '0.875rem', weight: 400, font: 'General Sans', tracking: '0' },
  { label: 'Caption xs', size: '0.75rem', weight: 500, font: 'General Sans', tracking: '0' },
  { label: 'Mono base', size: '1rem', weight: 400, font: 'IBM Plex Mono', tracking: '0' },
  { label: 'Mono sm', size: '0.875rem', weight: 400, font: 'IBM Plex Mono', tracking: '0' },
];

export const Typography: Story = {
  render: () => (
    <div>
      <h2 style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontSize: 24, fontWeight: 700, color: 'var(--ink)', marginBottom: 24, letterSpacing: '-0.03em' }}>
        Type Scale
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        {TYPE_SCALE.map((t) => (
          <div
            key={t.label}
            style={{
              display: 'flex', alignItems: 'baseline', gap: 24,
              padding: '16px 0', borderBottom: '1px solid var(--border-color)',
            }}
          >
            <span style={{ width: 140, flexShrink: 0, fontSize: 11, color: 'var(--muted)', fontFamily: 'IBM Plex Mono, monospace', paddingTop: 4 }}>
              {t.label}
            </span>
            <span
              style={{
                fontFamily: `${t.font}, sans-serif`,
                fontSize: t.size,
                fontWeight: t.weight,
                letterSpacing: t.tracking,
                color: 'var(--ink)',
                lineHeight: 1.1,
              }}
            >
              The quick brown fox
            </span>
          </div>
        ))}
      </div>
    </div>
  ),
};

/* ─── Spacing ──────────────────────────────────────────────────────────────── */
const SPACING = [4, 8, 12, 16, 24, 32, 48, 64];

export const Spacing: Story = {
  render: () => (
    <div>
      <h2 style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontSize: 24, fontWeight: 700, color: 'var(--ink)', marginBottom: 24, letterSpacing: '-0.03em' }}>
        Spacing Scale
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {SPACING.map((px) => (
          <div key={px} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ width: 60, flexShrink: 0, fontSize: 12, color: 'var(--muted)', fontFamily: 'IBM Plex Mono, monospace' }}>
              {px}px
            </span>
            <div
              style={{
                height: 20,
                width: px,
                background: 'var(--primary)',
                borderRadius: 3,
                opacity: 0.8,
              }}
            />
            <span style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'IBM Plex Mono, monospace' }}>
              {px / 4} × base
            </span>
          </div>
        ))}
      </div>
    </div>
  ),
};

/* ─── Radii ────────────────────────────────────────────────────────────────── */
const RADII = [
  { name: 'sm', value: '4px', var: '--radius-sm' },
  { name: 'md', value: '6px', var: '--radius-md' },
  { name: 'lg', value: '10px', var: '--radius-lg' },
  { name: 'xl', value: '14px', var: '--radius-xl' },
  { name: 'full', value: '9999px', var: '--radius-full' },
];

export const Radii: Story = {
  render: () => (
    <div>
      <h2 style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontSize: 24, fontWeight: 700, color: 'var(--ink)', marginBottom: 24, letterSpacing: '-0.03em' }}>
        Border Radii
      </h2>
      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'flex-end' }}>
        {RADII.map((r) => (
          <div key={r.name} style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
            <div
              style={{
                width: 80,
                height: 80,
                background: 'var(--primary-subtle)',
                border: '2px solid var(--primary)',
                borderRadius: r.value === '9999px' ? 9999 : r.value,
              }}
            />
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)', margin: 0 }}>{r.name}</p>
              <p style={{ fontSize: 11, color: 'var(--muted)', margin: 0, fontFamily: 'IBM Plex Mono, monospace' }}>
                {r.value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
};

/* ─── Shadows ──────────────────────────────────────────────────────────────── */
export const Shadows: Story = {
  render: () => (
    <div>
      <h2 style={{ fontFamily: 'Cabinet Grotesk, sans-serif', fontSize: 24, fontWeight: 700, color: 'var(--ink)', marginBottom: 24, letterSpacing: '-0.03em' }}>
        Shadows
      </h2>
      <p style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 32 }}>
        In light mode, shadows define elevation. In dark mode, elevation is communicated through borders and surface colours instead.
      </p>
      <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <div key={size} style={{ textAlign: 'center' }}>
            <div
              style={{
                width: 120,
                height: 80,
                borderRadius: 10,
                background: 'var(--surface)',
                border: '1px solid var(--border-color)',
                boxShadow: `var(--shadow-${size})`,
                marginBottom: 12,
              }}
            />
            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)', margin: 0 }}>shadow-{size}</p>
            <p style={{ fontSize: 11, color: 'var(--muted)', margin: 0, fontFamily: 'IBM Plex Mono, monospace' }}>
              var(--shadow-{size})
            </p>
          </div>
        ))}
      </div>
    </div>
  ),
};
