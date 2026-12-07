/*
 * This program and the accompanying materials are made available under the terms of the
 * Eclipse Public License v2.0 which accompanies this distribution, and is available at
 * https://www.eclipse.org/legal/epl-v20.html
 *
 * SPDX-License-Identifier: EPL-2.0
 *
 * Copyright Contributors to the Zowe Project.
 */

import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import { defineConfig, globalIgnores } from "eslint/config";
import jest from "eslint-plugin-jest";
import unusedImports from "eslint-plugin-unused-imports";
import globals from "globals";

export default defineConfig([
    globalIgnores(["**/*.js", "**/*.d.ts"]),
    {
        files: ["**/*.ts"],
        extends: [js.configs.recommended, tsPlugin.configs["flat/recommended"]],
        languageOptions: {
            ecmaVersion: 2021,
            sourceType: "module",
            globals: globals.node,
            parser: tsParser,
            parserOptions: {
                project: ["./tsconfig.json", "./__tests__/test-tsconfig.json"],
                tsconfigRootDir: import.meta.dirname
            }
        },
        plugins: {
            "@stylistic": stylistic,
            "unused-imports": unusedImports
        },
        rules: {
            "no-console": "error",
            "no-useless-assignment": "warn",
            "preserve-caught-error": "warn",
            "@stylistic/comma-dangle": ["warn", "only-multiline"],
            "@stylistic/indent": ["warn", 4],
            "@stylistic/max-len": ["warn", 150],
            "@stylistic/no-multiple-empty-lines": "warn",
            "@stylistic/no-trailing-spaces": "warn",
            "@stylistic/semi": "warn",
            "@typescript-eslint/explicit-module-boundary-types": "off",
            "@typescript-eslint/no-empty-object-type": ["error", { allowInterfaces: "with-single-extends" }],
            "@typescript-eslint/no-explicit-any": "warn",
            "@typescript-eslint/no-inferrable-types": "off",
            "@typescript-eslint/no-magic-numbers": ["warn", {
                ignore: [-1, 0, 1, 2],
                ignoreDefaultValues: true,
                ignoreReadonlyClassProperties: true
            }],
            "@typescript-eslint/no-require-imports": "off",
            "@typescript-eslint/no-unused-vars": "off",
            "unused-imports/no-unused-imports": "warn",
            "unused-imports/no-unused-vars": ["warn", { args: "none" }]
        }
    },
    {
        files: ["**/__tests__/**/*.ts"],
        extends: [jest.configs["flat/recommended"]],
        rules: {
            "jest/expect-expect": ["warn", { assertFunctionNames: ["expect*", "**.*expect*"] }],
            "jest/no-conditional-expect": "off",
            "jest/no-standalone-expect": "off",
            "unused-imports/no-unused-vars": "off",
            "@typescript-eslint/no-deprecated": "error",
            "@typescript-eslint/no-explicit-any": "off",
            "@typescript-eslint/no-magic-numbers": "off"
        }
    }
]);
