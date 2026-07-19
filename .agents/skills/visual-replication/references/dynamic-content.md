# Dynamic Content Decision Tree

Use this reference when a reference page changes between captures.

## Step 1: Identify the source of change

Determine whether the changing element is:
- controlled by the local application;
- based on current time;
- randomized;
- personalized by account/cookie/geolocation;
- loaded from a third party;
- a rotating banner/carousel;
- an animation/video;
- a live inventory/price/feed;
- an experiment variant;
- a late-loading font or image;
- layout movement caused by missing dimensions.

Do not label content “dynamic” without identifying evidence.

## Step 2: Choose the least destructive stabilization

Preferred order:
1. Set deterministic local fixture/seed data.
2. Set reference cookies, locale, country, currency, and language.
3. Freeze time.
4. Navigate or interact into a repeatable state.
5. Stop autoplay at a known slide/frame.
6. wait for a stable ready condition.
7. hide or mask a third-party/out-of-scope region.
8. use a user-approved static screenshot baseline.

## Step 3: Protect scope integrity

A region may be hidden/masked only when:
- it is outside the agreed implementation scope; or
- its content is controlled by an unavailable third party; or
- the user approves exclusion; or
- the visual test separately verifies its stable shell/geometry.

Do not mask:
- core navigation;
- the region being implemented;
- a wrong image;
- mismatched text;
- layout overflow;
- a component that is merely difficult to reproduce.

## Step 4: Document

For every stabilization rule record:
- selector/region;
- reason;
- method;
- whether applied to reference, local, or both;
- effect on scoring;
- what is still verified.

If a volatile region changes layout around it, hiding only its pixels is insufficient. Stabilize or verify its geometry.
