/**
 * Be sure to set NODE_ENV to the envName configured below
 * to load its configuration on Ionic serve / build or any other command
 * 
 * eg: export NODE_ENV=prod && ionic serve
 * 
 * appUrl = webpage url
 */
export const environmentList = [
  {
    envName: 'khalid',
    apiEndpoint: 'http://localhost/~BAWES/payroll/admin/web/v1',
    environmentName: 'Khalid Local Machine'
  },
  {
    envName: 'krushn',
    apiEndpoint: 'http://localhost/studenthub-profile-builder/admin/web/v1',
    environmentName: 'Krushn Local Machine'
  },
  {
    envName: 'anil',
    apiEndpoint: 'http://admin.studenthub1.local/v1',
    environmentName: 'Anil Local Machine'
  },
  {
    envName: 'prod',
    apiEndpoint: 'https://admin-api.studenthub.co/v1',
    environmentName: 'Production Server'
  },
  {
    envName: 'dev',
    //apiEndpoint: 'http://admin-api.dev.studenthub.co/v1',
    apiEndpoint: 'http://localhost/studenthub-profile-builder/admin/web/v1',
    environmentName: 'Dev Server'
  }
]; 