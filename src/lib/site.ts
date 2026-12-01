export const releaseUrl = 'https://github.com/alvarolorentedev/barklarm-app/releases/latest';
export const releaseVersion = '4.1.0';
export const releaseNotesUrl = `https://github.com/alvarolorentedev/barklarm-app/releases/tag/v${releaseVersion}`;
export const repositoryUrl = 'https://github.com/alvarolorentedev/barklarm-app';
export const flowGraphUrl = 'https://github.com/alvarolorentedev/opencode-flowgraph';
export const iterchangeUrl = 'https://github.com/alvarolorentedev/opencode-cloud-link-releases';
export const socialImage = '/img/product/barklarm-og-1200x630.png';
export const socialImageWidth = 1200;
export const socialImageHeight = 630;
export const socialImageAlt = 'Barklarm Radiator and AI analysis with synthetic demo data';

export const nav = [
  { label: 'Integrations', href: '/#integrations' },
  { label: 'Docs', href: '/docs/intro' },
  { label: 'Ecosystem', href: '/#ecosystem' },
  { label: 'Blog', href: '/blog' },
];

export const integrations = [
  { name: 'GitHub Actions', href: '/docs/configuration/github-actions', detailed: true, depth: 'Execution diagnostics' },
  { name: 'Azure DevOps', href: '/docs/configuration/azure-devops', detailed: true, depth: 'Pipeline diagnostics' },
  { name: 'Bitbucket Pipelines', href: '/docs/configuration/bitbucket-pipelines', detailed: true, depth: 'Pipeline diagnostics' },
  { name: 'Sentry', href: '/docs/configuration/sentry', detailed: true, depth: 'Exception diagnostics' },
  { name: 'Graylog', href: '/docs/configuration/graylog', detailed: true, depth: 'Legacy 4.x · stream ID required' },
  { name: 'CCTray', href: '/docs/configuration/cctray', detailed: false, depth: 'Identity and handoff' },
  { name: 'Datadog', href: '/docs/configuration/datadog-monitors', detailed: false, depth: 'Operational diagnostics · pending live qualification' },
  { name: 'Grafana (alpha)', href: '/docs/configuration/grafana', detailed: false, depth: 'Runtime rule diagnostics · pending live qualification' },
  { name: 'Opsgenie', href: '/docs/configuration/opsgenie', detailed: false, depth: 'Limited alert evidence · pending live qualification' },
  { name: 'New Relic', href: '/docs/configuration/new-relic', detailed: false, depth: 'Monitoring only' },
];

export function canonicalPath(path: string) {
  return path.replace(/(?:\/index)?\.html$|\/$/g, '') || '/';
}
