import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';

const eslintConfig = defineConfig([
  ...nextVitals,
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
])

eslintConfig[0].settings = {
  ...eslintConfig[0].settings,
  react: { version: "19.3.0" }
}

console.log(eslintConfig[0])

export default eslintConfig
