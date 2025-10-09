// cypress.config.ts

import { defineConfig } from "cypress";
import { addCucumberPreprocessorPlugin } from "@badeball/cypress-cucumber-preprocessor";
import webpack from "webpack";devtool: 'source-map'
// The 'import webpack' line has been removed

async function setupNodeEvents(
  on: Cypress.PluginEvents,
  config: Cypress.PluginConfigOptions
): Promise<Cypress.PluginConfigOptions> {
  await addCucumberPreprocessorPlugin(on, config);

  const webpackPreprocessor = require("@cypress/webpack-preprocessor");
  on(
    "file:preprocessor",
    webpackPreprocessor({
      webpackOptions: {
        target: "web",
        resolve: {
          extensions: [".ts", ".js"],
          fallback: {
            crypto: require.resolve("crypto-browserify"),
            stream: require.resolve("stream-browserify"),
            buffer: require.resolve("buffer/"),
            process: require.resolve("process/browser"),
          },
        },
        plugins: [
          new webpack.ProvidePlugin({
            Buffer: ["buffer", "Buffer"],
            process: "process/browser",
            crypto: "crypto-browserify",
          }),
        ],
        module: {
          rules: [
            {
              test: /\.ts$/,
              exclude: [/node_modules/],
              use: [{ loader: "ts-loader" }],
            },
            {
              test: /\.js$/,
              exclude: [/node_modules/],
              use: [{ loader: "babel-loader", options: { presets: ["@babel/preset-env"] } }],
            },
            {
              test: /\.feature$/,
              use: [{ loader: "@badeball/cypress-cucumber-preprocessor/webpack", options: config }],
            },
          ],
        },
        devtool: 'inline-source-map',
      },
    })
  );

  return config;
}

export default defineConfig({
  projectId: "zvjf49",
  chromeWebSecurity: false,
  e2e: {
    baseUrl: "https://hml.revendamais.com.br/application/index.php",
    specPattern: "cypress/e2e/**/*.feature",
    setupNodeEvents,
    pageLoadTimeout: 480000,
        // --- Configuração da Resolução Global ---
    viewportWidth: 1280, // Largura padrão (em pixels)
    viewportHeight: 720, // Altura padrão (em pixels)
  },
});