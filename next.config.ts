import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // public/time-ledger/index.html 은 메뉴에 없는 단독 페이지다.
  // 인쇄물에 QR로 들어가는 주소라 /time-ledger 를 바꾸지 않는다.
  async rewrites() {
    return [{ source: "/time-ledger", destination: "/time-ledger/index.html" }];
  },
};

export default nextConfig;
