export const releaseUrl = 'https://github.com/alvarolorentedev/barklarm-app/releases/latest';
export const repositoryUrl = 'https://github.com/alvarolorentedev/barklarm-app';
export const flowGraphUrl = 'https://github.com/alvarolorentedev/opencode-flowgraph';
export const socialImage = '/img/product/social-card.jpg';
export const socialImageAlt = 'Barklarm 4 radiator showing operational status for example projects';

export const nav = [
  { label: 'Integrations', href: '/#integrations' },
  { label: 'Docs', href: '/docs/intro' },
  { label: 'Ecosystem', href: '/#ecosystem' },
  { label: 'Blog', href: '/blog' },
];

export const integrations = [
  { name: 'GitHub Actions', href: '/docs/configuration/github-actions', diagnostics: true, image: '/img/product/githubactions.svg' },
  { name: 'Azure DevOps', href: '/docs/configuration/azure-devops', diagnostics: false, image: '/img/product/azure-devops.svg' },
  { name: 'Bitbucket Pipelines', href: '/docs/configuration#other-integrations', diagnostics: false },
  { name: 'CCTray', href: '/docs/configuration/cctray', diagnostics: false },
  { name: 'Datadog', href: '/docs/configuration/datadog-monitors', diagnostics: false, image: '/img/product/datadog.svg' },
  { name: 'Grafana (Alpha)', href: '/docs/configuration#other-integrations', diagnostics: false },
  { name: 'Graylog', href: '/docs/configuration#other-integrations', diagnostics: false },
  { name: 'New Relic', href: '/docs/configuration/new-relic', diagnostics: false, image: '/img/product/newrelic.svg' },
  { name: 'Opsgenie', href: '/docs/configuration#other-integrations', diagnostics: false },
  { name: 'Sentry', href: '/docs/configuration/sentry', diagnostics: false, image: '/img/product/sentry.svg' },
];

export function canonicalPath(path: string) {
  return path.replace(/(?:\/index)?\.html$|\/$/g, '') || '/';
}
