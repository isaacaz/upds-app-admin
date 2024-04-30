import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());
  console.log("🚀 ~ defineConfig ~ env:", env);

  return {
    plugins: [react()],
    server: {
      host: true,
    },
    build: {
      outDir: "./dist/" + mode,
    },
    publicDir: "./public",
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    /*   experimental: {
      renderBuiltUrl(filename, { hostId, hostType, type }) {
        console.log(
          "🚀 ~ renderBuiltUrl ~ filename:",
          filename,
          hostId,
          hostType,
          type
        );
        if (type === "public") {
          console.log("🚀 ~ renderBuiltUrl ~ filename:", filename);
        }
        return env.VITE_BASE_URL + "/" + filename;
      },
    }, */
  };
});
