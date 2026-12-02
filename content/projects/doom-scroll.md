## Overview

Doom Scroll is an agent-gated vertical short-video companion mod for Herdr supporting TikTok, Instagram Reels, and YouTube Shorts inside either a `420x740` overlay (`Ctrl+Shift+D`) or a docked right-hand workspace panel.

Designed around strict focus discipline, `evaluateGate()` unlocks playback strictly while at least one monitored AI coding agent is actively working. The instant all watched agents finish, pause, or trigger a permission block (`blocked`), a compiled Swift companion helper (`doom-scroll-host`) pauses and mutes active media streams, hides the docked macOS `WKWebView`, logs an Agent Save metric, and returns keyboard focus straight to the agent terminal.

## Key Capabilities

- **Strict Agent Gating**: Supports `any`, `space`, and `selected` agent scopes with instant interrupt cutoff whenever an agent requests confirmation or completes its turn.
- **Native macOS WKWebView Companion**: Compiles `doom-scroll-host.swift` via `swiftc -O` to a local loopback helper with automatic `CGWindow` dock tracking, `WKHTTPCookieStore` session detection, and OAuth child popup support.
- **Session Persistence & Media Guards**: Injected `HTMLMediaElement` hooks enforce mute state, playback speeds (`1x`, `1.25x`, `1.5x`, `2x`), auto-advance clip detection, and optional daily time quotas (`15m`, `30m`, `60m`).
- **Offline Check Safety & Cross-Platform Fallback**: Automatically falls back to external browser launches on non-macOS systems while guarding timers and filesystem calls during `herdr-app check`.
