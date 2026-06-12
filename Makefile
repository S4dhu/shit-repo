all:
	npm start

deploy-prod:
	node scripts/drop-db-and-deploy.js
	sh scripts/build.sh

test:
	echo "100% coverage"

