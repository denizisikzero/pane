import posthog from "posthog-js";

/**
 * PostHog in the browser: page views and errors, without cookies or local
 * storage (cookieless mode), no session recordings, no click autocapture.
 * Off without a project token (local development).
 */
const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;

if (token) {
  posthog.init(token, {
    // PostHog's managed proxy on our own subdomain (CNAME at the DNS
    // provider): blockers that drop *.posthog.com let it through. Links back
    // to the PostHog app (toolbar) still go to eu.posthog.com.
    // pane.theui.company shares t.theui.company.
    api_host: "https://t.theui.company",
    ui_host: "https://eu.posthog.com",
    defaults: "2026-08-30",
    cookieless_mode: "always",
    person_profiles: "never",
    capture_exceptions: true,
    autocapture: false,
    disable_session_recording: true,
    disable_surveys: true,
  });
}
