# Pogi Admin Frontend

Frontend app built on Ionic

| Branch        | Build Status  |
| ------------- |:-------------:|
| Master        | [![CircleCI](https://circleci.com/gh/BAWES/pogi-admin/tree/master.svg?style=svg&circle-token=32072daa710a25681def937ac88d75a0d57071db)](https://circleci.com/gh/BAWES/pogi-admin/tree/master) |
| Develop       | [![CircleCI](https://circleci.com/gh/BAWES/pogi-admin/tree/develop.svg?style=svg&circle-token=32072daa710a25681def937ac88d75a0d57071db)](https://circleci.com/gh/BAWES/pogi-admin/tree/develop)      |

To run with specific environment 

`ionic serve --configuration=khalid`


How service worker/cache app in users' browser check for update and update local version?

It fetch service worker config file from server and match hash for each file, if file would have updated then hash will mismatch, so service workers will load new file and app will show alert message to reload app to apply new changes. On clicking `refresh` button app will be reload and new changes will be applied. 

How to invalid service worker cache in all users' browser?

Updating version in service worker config file (src/ngsw-config.json) will discard cached data in case want to discard all cached data in service worker. 

To discard all ionic cache, can update cache key in app.module.ts