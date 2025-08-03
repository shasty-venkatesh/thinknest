import { auth } from "./lib/auth";

export default middleware = auth;

export const config = {
  matcher: ["/account/:path"],
};
