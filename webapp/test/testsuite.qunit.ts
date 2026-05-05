import type {SuiteConfiguration} from "sap/ui/test/starter/config";
export default {
	name: "QUnit test suite for the UI5 Application: com.user.helloworld",
	defaults: {
		page: "ui5://test-resources/com/user/helloworld/Test.qunit.html?testsuite={suite}&test={name}",
		qunit: {
			version: 2
		},
		sinon: {
			version: 4
		},
		ui5: {
			language: "EN",
			theme: "sap_horizon"
		},
		coverage: {
			only: ["com/user/helloworld/"],
			never: ["test-resources/com/user/helloworld/"]
		},
		loader: {
			paths: {
				"com/user/helloworld": "../"
			}
		}
	},
	tests: {
		"unit/unitTests": {
			title: "Unit tests for com.user.helloworld"
		},
		"integration/opaTests": {
			title: "Integration tests for com.user.helloworld"
		}
	}
} satisfies SuiteConfiguration;
