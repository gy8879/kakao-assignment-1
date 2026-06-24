import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // 상위 폴더 lockfile 때문에 workspace root가 꼬이는 문제 방지
  outputFileTracingRoot: path.resolve(__dirname),
};

export default nextConfig;
