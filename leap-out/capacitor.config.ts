import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "app.leapout",
  appName: "Leap Out",
  webDir: "out",
  server: {
    // https scheme keeps WebView in a secure context so localStorage
    // (Log + Itinerary) behaves like a normal browser origin
    androidScheme: "https",
  },
  android: {
    allowMixedContent: true,
  },
};

export default config;
