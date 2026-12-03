/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";
import { withFilmReact } from "./film-react-alias.mjs";

Config.setRspack(true);
// The Studio and CLI renders share render-vbs.mjs's React resolution.
Config.overrideWebpackConfig((config) => withFilmReact(config, process.cwd()));
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setCodec("h264");
Config.setCrf(16);
