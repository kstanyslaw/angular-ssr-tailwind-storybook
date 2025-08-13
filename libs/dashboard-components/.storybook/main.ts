import type { StorybookConfig } from '@storybook/angular';

const config: StorybookConfig = {
  stories: ['../**/*.@(mdx|stories.@(js|jsx|ts|tsx))'],
  addons: [],
  framework: {
    name: '@storybook/angular',
    options: {},
  },
};

export default config;

// To customize your webpack configuration you can use the webpackFinal field.
// Check https://storybook.js.org/docs/react/builders/webpack#extending-storybooks-webpack-config
// and https://nx.dev/recipes/storybook/custom-builder-configs

// import type { StorybookConfig } from '@storybook/angular';
// import { join, dirname } from 'path';

// const config: StorybookConfig = {
//   stories: ['../**/*.stories.@(js|jsx|ts|tsx)'],
//   addons: [
//     '@storybook/addon-essentials',
//     {
//       name: '@storybook/addon-styling',
//       options: {
//         postCss: {
//           implementation: require('postcss'),
//         },
//       },
//     },
//   ],
//   framework: {
//     name: '@storybook/angular',
//     options: {},
//   },
//   webpackFinal: async (config) => {
//     // Добавляем поддержку Tailwind
//     config.module?.rules?.push({
//       test: /\.css$/,
//       use: [
//         'style-loader',
//         {
//           loader: 'css-loader',
//           options: {
//             importLoaders: 1,
//           },
//         },
//         {
//           loader: 'postcss-loader',
//           options: {
//             implementation: require('postcss'),
//             postcssOptions: {
//               config: true,
//             },
//           },
//         },
//       ],
//       include: [
//         join(__dirname, '../src'),
//         join(__dirname, '../../styles') // Путь к вашим глобальным стилям
//       ],
//     });

//     return config;
//   },
// };

// export default config;
