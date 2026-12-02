import path from 'node:path';
import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		// clearMocks: true, the Vitest 5 default
		// mockReset: true, false by default
		// restoreMocks: true, false by default
		coverage: {
			provider: "v8",
		},
	},
	root: process.cwd(),
	resolve: {
		alias: {
			"@": path.resolve(import.meta.dirname, 'src'),
      "@spec": path.resolve(import.meta.dirname, 'spec'),
      "@domain": path.resolve(import.meta.dirname, 'src/domain'),
      "@application": path.resolve(import.meta.dirname, 'src/application'),
      "@infra": path.resolve(import.meta.dirname, 'src/infra'),
      "@shared": path.resolve(import.meta.dirname, 'src/shared'),
      "@modules": path.resolve(import.meta.dirname, 'src/modules'),
      "@config": path.resolve(import.meta.dirname, 'src/config'),
      "@routes": path.resolve(import.meta.dirname, 'src/routes'),
      "@utils": path.resolve(import.meta.dirname, 'src/utils'),
      "@lib": path.resolve(import.meta.dirname, 'src/lib')
		},
	},
});
