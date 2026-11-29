export { default } from "next-auth/middleware";

export const config = {
  matcher: ["/xpanel/dashboard/:path*", "/xpanel/packages/:path*", "/xpanel/enquiries/:path*", "/xpanel/blog/:path*", "/xpanel/testimonials/:path*", "/xpanel/gallery/:path*"],
};
