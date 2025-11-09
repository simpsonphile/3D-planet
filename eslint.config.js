// eslint.config.js
import frontConfig from "./apps/front/eslint.config.js";
import { globalIgnores } from "eslint/config";

export default [
  globalIgnores(["dist", "node_modules"]),
  ...frontConfig,
  // You can import more sub-configs here later
];
