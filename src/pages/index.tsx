import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className={clsx('hero__title', styles.heroTitle)}>
          {siteConfig.title}
        </Heading>
        <p className={clsx('hero__subtitle', styles.heroSubtitle)}>
          {siteConfig.tagline}
        </p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg margin-right--md"
            to="/docs/intro">
            Read the manual
          </Link>
          <Link
            className="button button--outline button--secondary button--lg"
            href="https://github.com/gopact-ai">
            View on GitHub
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title="Agent workflow infrastructure for Go"
      description="gopact provides typed, observable, and resumable agent workflow infrastructure for Go.">
      <HomepageHeader />
      <main>
        <section className={styles.section}>
          <div className="container">
            <div className="row">
              <div className="col col--4">
                <h2>Typed contracts</h2>
                <p>
                  Build agent workflows around explicit Go interfaces and
                  reproducible runtime behavior.
                </p>
              </div>
              <div className="col col--4">
                <h2>Observable runs</h2>
                <p>
                  Capture decisions, tool calls, model calls, artifacts, and
                  verification data as first-class execution records.
                </p>
              </div>
              <div className="col col--4">
                <h2>Resumable workflows</h2>
                <p>
                  Design long-running agent work that can checkpoint, replay,
                  resume, and be tested with conformance suites.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
