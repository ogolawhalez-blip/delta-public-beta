# Public economic reference boundary (release candidate)

Base: ef2fe6576d3e5abdbe6c424ee7eac334c1bc16cb. Local review branch only. This integrates the research-link portion of the isolated Dec 24 candidate; numeric transport and caller-injected grants were deliberately removed following independent boundary review.

* No numeric data source is authorized for anonymous redistribution by this release. All supported quote requests return 503 with null; other symbols and unexpected/repeated query keys return 400 without echoing input.
* No network calls, internal origins, credentials, runtime grant configuration, caching or provider consumption occur. Hence there is no upstream provider rate-limit exposure. Public endpoint abuse controls remain a hosted release gate.
* No Founder/Replica identity, native-asset prices or financial execution. Research links are external, dated source documentation rather than an executable market quote; SEC filings are not a price feed.
* Activation must be separate: verified direct series (not derived FX), valid source contract/attribution, explicit expiry and revocation, authorized dedicated public projection service identity/origin, enforceable provider rate limits, freshness/timezone tests, independent release review and real HTTP/browser acceptance.
* Existing upstream auth, private routes, financial boundaries, legacy account behavior and deployed artifact are not certified by this change. Do not promote the upstream baseline blindly.
* Rollback: keep existing production artifact; remove/revert only this review commit if abandoned. Do not rewrite or clean the original dirty checkout.
