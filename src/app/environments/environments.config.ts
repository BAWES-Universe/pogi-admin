/**
 * Be sure to set NODE_ENV to the envName configured below
 * to load its configuration on Ionic serve / build or any other command
 *
 * eg: export NODE_ENV=krushn && ionic serve
 *
 * appUrl = webpage url
 */
export const environmentList = [
  {
    envName: 'localkhalid',
    apiEndpoint: 'http://localhost/~BAWES/payroll/admin/web/v1',
    environmentName: 'Khalid Local Machine'
  },
  {
    envName: 'khalid',
    apiEndpoint: 'https://admin.dev.studenthub.co/api/v1',
    environmentName: 'Khalid Dev Server on Local Machine'
  },
  {
    envName: 'saoud',
    apiEndpoint: 'https://admin.dev.studenthub.co/api/v1',
    environmentName: 'Saoud Local Machine'
  },
  {
    envName: 'krushn',
    apiEndpoint: 'http://localhost:8888/pogi/admin/web/v1',
    environmentName: 'Krushn Local Machine'
  },
  {
    envName: 'anil',
    apiEndpoint: 'http://localhost/bewas/pogi/pogi/admin/web/v1',
    environmentName: 'Anil Local Machine'
  },
  {
    envName: 'prod',
    apiEndpoint: 'https://admin.studenthub.co/v1',
    environmentName: 'Production Server'
  },
  {
    envName: 'dev',
    apiEndpoint: 'https://admin.dev.studenthub.co/api/v1',
    environmentName: 'Dev Server'
  }
];
