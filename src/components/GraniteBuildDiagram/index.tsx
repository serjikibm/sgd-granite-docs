// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import styles from './styles.module.css';

type BoxProps = {x: number; y: number; w: number; title: string; sub: string; accent?: boolean};

function Box({x, y, w, title, sub, accent}: BoxProps) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={60} className={accent ? styles.boxAccent : styles.box} />
      <text x={x + w / 2} y={y + 26} className={styles.title}>
        {title}
      </text>
      <text x={x + w / 2} y={y + 46} className={styles.sub}>
        {sub}
      </text>
    </g>
  );
}

function Arrow({x1, y1, x2, y2, label, lx, ly}: {x1: number; y1: number; x2: number; y2: number; label?: string; lx?: number; ly?: number}) {
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} className={styles.line} markerEnd="url(#gb-arrow)" />
      {label && (
        <text x={lx ?? (x1 + x2) / 2} y={ly ?? (y1 + y2) / 2 - 8} className={styles.label}>
          {label}
        </text>
      )}
    </g>
  );
}

/**
 * Concept-level picture of a Granite.build pipeline. Deliberately generic:
 * component names and the list of supported environments live in the
 * Granite.build repository, not here.
 */
export default function GraniteBuildDiagram(): React.ReactElement {
  return (
    <figure className={styles.figure}>
      <svg
        viewBox="0 0 760 250"
        role="img"
        aria-labelledby="gb-diagram-title gb-diagram-desc"
        className={styles.svg}>
        <title id="gb-diagram-title">How a Granite.build pipeline runs</title>
        <desc id="gb-diagram-desc">
          A build file is submitted to the Granite.build server, which runs the pipeline's targets in order:
          download, fine-tune, and evaluate. Each target runs in its own environment, and each passes its
          output artifact, a model and then a checkpoint, to the next.
        </desc>
        <defs>
          <marker id="gb-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className={styles.head} />
          </marker>
        </defs>

        <Box x={40} y={16} w={170} title="build.yaml" sub="the pipeline, as code" />
        <Arrow x1={210} y1={46} x2={300} y2={46} label="submit" />
        <Box x={300} y={16} w={260} title="Granite.build server" sub="schedules targets, tracks artifacts" accent />
        <Arrow x1={430} y1={76} x2={430} y2={118} label="dispatch" lx={470} ly={102} />

        <rect x={16} y={118} width={728} height={116} className={styles.group} />
        <text x={30} y={138} className={styles.groupLabel}>
          Targets, each in the environment it names
        </text>

        <Box x={40} y={156} w={170} title="download" sub="local process" />
        <Arrow x1={210} y1={186} x2={295} y2={186} label="model" />
        <Box x={295} y={156} w={170} title="fine-tune" sub="GPU cluster" />
        <Arrow x1={465} y1={186} x2={550} y2={186} label="checkpoint" />
        <Box x={550} y={156} w={170} title="evaluate" sub="cloud GPU" />
      </svg>
      <figcaption className={styles.caption}>
        An example three-stage pipeline. Stage names and environments are illustrative.
      </figcaption>
    </figure>
  );
}
