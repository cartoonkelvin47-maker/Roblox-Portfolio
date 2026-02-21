export default function Home() {
  return (
    <div class="min-h-screen bg-midnight text-text-primary">
      {/* ===== HERO HEADER ===== */}
      <header class="relative overflow-hidden">
        {/* Subtle grid background */}
        <div class="absolute inset-0 opacity-[0.03]" style={{
          "background-image": "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          "background-size": "60px 60px"
        }} />

        {/* Top accent line */}
        <div class="h-[1px] glow-line" />

        {/* Navigation bar */}
        <nav class="relative z-10 max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <div class="w-2 h-2 rounded-full bg-cyan shadow-[0_0_8px_rgba(0,242,255,0.5)]" />
            <span class="text-sm font-mono text-text-secondary tracking-wider uppercase">Systems.Engineer</span>
          </div>
          <div class="flex items-center gap-8">
            <a href="#competencies" class="link-hover text-sm tracking-wide">Competencies</a>
            <a href="#deep-dive" class="link-hover text-sm tracking-wide">Projects</a>
            <a href="#philosophy" class="link-hover text-sm tracking-wide">Philosophy</a>
            <a href="#contact" class="link-hover text-sm tracking-wide">Contact</a>
          </div>
        </nav>

        {/* Hero content */}
        <div class="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-32">
          <div class="fade-in">
            <div class="flex items-center gap-3 mb-6">
              <div class="h-[1px] w-12 bg-cyan opacity-50" />
              <span class="text-xs font-mono text-cyan tracking-[0.2em] uppercase">Senior Roblox Systems Engineer</span>
            </div>

            <h1 class="text-5xl md:text-6xl font-semibold leading-tight tracking-tight max-w-4xl">
              Advanced Systems Architecture
              <br />
              <span class="text-text-secondary font-light">&</span>{" "}
              Gameplay Engineering<span class="glow-text">.</span>
            </h1>

            <p class="mt-8 text-lg text-text-secondary max-w-2xl leading-relaxed font-light">
              Specializing in high-performance Pathfinding, Spatial Partitioning,
              and OOP-driven game frameworks.
            </p>

            <div class="flex items-center gap-4 mt-10">
              <a href="#deep-dive" class="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-cyan/10 text-cyan border border-cyan/20 rounded hover:bg-cyan/15 hover:border-cyan/30 transition-all duration-300">
                View Projects
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 9l-7 7-7-7" /></svg>
              </a>
              <a href="#contact" class="inline-flex items-center gap-2 px-6 py-3 text-sm text-text-secondary border border-border rounded hover:border-border-light hover:text-text-primary transition-all duration-300">
                Get in Touch
              </a>
            </div>
          </div>

          {/* Decorative metrics */}
          <div class="absolute right-6 top-24 hidden lg:flex flex-col gap-6 items-end fade-in fade-in-delay-2">
            <div class="text-right">
              <div class="text-3xl font-light text-text-primary font-mono">5+</div>
              <div class="text-xs text-text-muted tracking-wider uppercase mt-1">Years Experience</div>
            </div>
            <div class="h-8 w-[1px] bg-border" />
            <div class="text-right">
              <div class="text-3xl font-light text-text-primary font-mono">50+</div>
              <div class="text-xs text-text-muted tracking-wider uppercase mt-1">Systems Built</div>
            </div>
            <div class="h-8 w-[1px] bg-border" />
            <div class="text-right">
              <div class="text-3xl font-light glow-text font-mono">A*</div>
              <div class="text-xs text-text-muted tracking-wider uppercase mt-1">Pathfinding</div>
            </div>
          </div>
        </div>
      </header>

      <div class="section-divider" />

      {/* ===== CORE COMPETENCIES GRID ===== */}
      <section id="competencies" class="max-w-6xl mx-auto px-6 py-28">
        <div class="flex items-center gap-3 mb-4 fade-in">
          <span class="text-xs font-mono text-cyan tracking-[0.2em] uppercase">01</span>
          <div class="h-[1px] w-8 bg-cyan opacity-40" />
          <span class="text-xs font-mono text-text-muted tracking-[0.15em] uppercase">What I Do</span>
        </div>
        <h2 class="text-3xl font-semibold tracking-tight mb-16 fade-in">Core Competencies</h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Card 1: Architectural Design */}
          <div class="glass-card rounded-lg p-8 fade-in fade-in-delay-1">
            <div class="flex items-center gap-3 mb-5">
              <div class="w-10 h-10 rounded-lg bg-cyan/5 border border-cyan/10 flex items-center justify-center">
                <svg class="w-5 h-5 text-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
              </div>
              <h3 class="text-lg font-medium">Architectural Design</h3>
            </div>
            <p class="text-text-secondary text-sm leading-relaxed mb-5">
              Building scalable, maintainable game architectures through proven software patterns.
            </p>
            <div class="flex flex-wrap gap-2">
              <span class="px-3 py-1 text-xs font-mono text-text-secondary bg-charcoal-lighter/50 border border-border rounded">OOP</span>
              <span class="px-3 py-1 text-xs font-mono text-text-secondary bg-charcoal-lighter/50 border border-border rounded">Service-Based Frameworks</span>
              <span class="px-3 py-1 text-xs font-mono text-text-secondary bg-charcoal-lighter/50 border border-border rounded">Modular Luau</span>
            </div>
          </div>

          {/* Card 2: Advanced Navigation */}
          <div class="glass-card rounded-lg p-8 fade-in fade-in-delay-2">
            <div class="flex items-center gap-3 mb-5">
              <div class="w-10 h-10 rounded-lg bg-cyan/5 border border-cyan/10 flex items-center justify-center">
                <svg class="w-5 h-5 text-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>
              </div>
              <h3 class="text-lg font-medium">Advanced Navigation</h3>
            </div>
            <p class="text-text-secondary text-sm leading-relaxed mb-5">
              Implementing intelligent agent movement through complex 3D environments with real-time obstacle awareness.
            </p>
            <div class="flex flex-wrap gap-2">
              <span class="px-3 py-1 text-xs font-mono text-text-secondary bg-charcoal-lighter/50 border border-border rounded">Dynamic Pathfinding</span>
              <span class="px-3 py-1 text-xs font-mono text-text-secondary bg-charcoal-lighter/50 border border-border rounded">A* Optimization</span>
              <span class="px-3 py-1 text-xs font-mono text-text-secondary bg-charcoal-lighter/50 border border-border rounded">Raycast Vision</span>
            </div>
          </div>

          {/* Card 3: Performance Scaling */}
          <div class="glass-card rounded-lg p-8 fade-in fade-in-delay-3">
            <div class="flex items-center gap-3 mb-5">
              <div class="w-10 h-10 rounded-lg bg-cyan/5 border border-cyan/10 flex items-center justify-center">
                <svg class="w-5 h-5 text-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 class="text-lg font-medium">Performance Scaling</h3>
            </div>
            <p class="text-text-secondary text-sm leading-relaxed mb-5">
              Optimizing runtime performance for large-scale multiplayer environments with hundreds of concurrent entities.
            </p>
            <div class="flex flex-wrap gap-2">
              <span class="px-3 py-1 text-xs font-mono text-text-secondary bg-charcoal-lighter/50 border border-border rounded">Spatial Partitioning (Octrees)</span>
              <span class="px-3 py-1 text-xs font-mono text-text-secondary bg-charcoal-lighter/50 border border-border rounded">Network Optimization</span>
              <span class="px-3 py-1 text-xs font-mono text-text-secondary bg-charcoal-lighter/50 border border-border rounded">Entity Management</span>
            </div>
          </div>

          {/* Card 4: Physics Engineering */}
          <div class="glass-card rounded-lg p-8 fade-in fade-in-delay-4">
            <div class="flex items-center gap-3 mb-5">
              <div class="w-10 h-10 rounded-lg bg-cyan/5 border border-cyan/10 flex items-center justify-center">
                <svg class="w-5 h-5 text-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <h3 class="text-lg font-medium">Physics Engineering</h3>
            </div>
            <p class="text-text-secondary text-sm leading-relaxed mb-5">
              Crafting realistic vehicle dynamics and character movement through custom physics simulations.
            </p>
            <div class="flex flex-wrap gap-2">
              <span class="px-3 py-1 text-xs font-mono text-text-secondary bg-charcoal-lighter/50 border border-border rounded">Constraint-based Vehicles</span>
              <span class="px-3 py-1 text-xs font-mono text-text-secondary bg-charcoal-lighter/50 border border-border rounded">Custom Character Controllers</span>
            </div>
          </div>
        </div>
      </section>

      <div class="section-divider" />

      {/* ===== TECHNICAL DEEP DIVE ===== */}
      <section id="deep-dive" class="max-w-6xl mx-auto px-6 py-28">
        <div class="flex items-center gap-3 mb-4 fade-in">
          <span class="text-xs font-mono text-cyan tracking-[0.2em] uppercase">02</span>
          <div class="h-[1px] w-8 bg-cyan opacity-40" />
          <span class="text-xs font-mono text-text-muted tracking-[0.15em] uppercase">Case Studies</span>
        </div>
        <h2 class="text-3xl font-semibold tracking-tight mb-16 fade-in">Technical Deep Dive</h2>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Video Embed Placeholder */}
          <div class="fade-in fade-in-delay-1">
            <div class="video-placeholder rounded-lg aspect-video flex flex-col items-center justify-center relative overflow-hidden">
              <div class="absolute inset-0 opacity-[0.02]" style={{
                "background-image": "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)",
                "background-size": "20px 20px"
              }} />
              <div class="relative z-10 flex flex-col items-center">
                <div class="w-16 h-16 rounded-full border border-border-light flex items-center justify-center mb-4 hover:border-cyan/30 transition-colors duration-300 cursor-pointer">
                  <svg class="w-6 h-6 text-text-secondary ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                </div>
                <span class="text-sm text-text-muted font-mono">Project Demo</span>
                <span class="text-xs text-text-muted/60 mt-1">HD Video Embed</span>
              </div>
            </div>

            <div class="mt-4 flex items-center gap-4">
              <div class="flex items-center gap-2">
                <div class="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span class="text-xs text-text-muted font-mono">Live System</span>
              </div>
              <span class="text-xs text-text-muted">|</span>
              <span class="text-xs text-text-muted font-mono">60 FPS Target</span>
              <span class="text-xs text-text-muted">|</span>
              <span class="text-xs text-text-muted font-mono">100+ Entities</span>
            </div>
          </div>

          {/* Right: Technical Write-up */}
          <div class="fade-in fade-in-delay-2">
            <h3 class="text-xl font-medium mb-2">Dynamic NPC Navigation System</h3>
            <p class="text-text-secondary text-sm leading-relaxed mb-6">
              A fully custom A*-based pathfinding system with dynamic obstacle avoidance,
              line-of-sight checks via raycasting, and real-time path recalculation for
              large-scale NPC populations.
            </p>

            <h4 class="text-sm font-mono text-cyan tracking-wider uppercase mb-4 flex items-center gap-2">
              <div class="w-1 h-4 bg-cyan rounded-full opacity-60" />
              Logic Breakdown
            </h4>
            <ul class="space-y-3 mb-8 text-sm text-text-secondary">
              <li class="flex items-start gap-3">
                <span class="text-cyan mt-0.5 text-xs">&#9654;</span>
                <span><span class="text-text-primary font-medium">Grid Generation</span> — Automated spatial grid creation based on workspace geometry with configurable cell resolution.</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-cyan mt-0.5 text-xs">&#9654;</span>
                <span><span class="text-text-primary font-medium">Heuristic Tuning</span> — Manhattan + Diagonal hybrid heuristic with weighted bias for terrain cost analysis.</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-cyan mt-0.5 text-xs">&#9654;</span>
                <span><span class="text-text-primary font-medium">Path Smoothing</span> — Post-process waypoint optimization using raycast validation to eliminate redundant nodes.</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-cyan mt-0.5 text-xs">&#9654;</span>
                <span><span class="text-text-primary font-medium">Dynamic Recalc</span> — Event-driven path invalidation when obstacles enter an NPC&rsquo;s projected route corridor.</span>
              </li>
            </ul>

            {/* Code Snippet */}
            <div class="code-block rounded-lg overflow-hidden">
              <div class="flex items-center justify-between px-4 py-2.5 border-b border-border">
                <div class="flex items-center gap-2">
                  <div class="w-3 h-3 rounded-full bg-red-500/60" />
                  <div class="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div class="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <span class="text-xs text-text-muted font-mono">PathfindingService.luau</span>
              </div>
              <pre class="p-5 text-sm leading-relaxed overflow-x-auto font-mono">
                <span class="text-text-muted">{"-- A* Pathfinding Core"}</span>{"\n"}
                <span class="text-cyan/80">{"local"}</span>{" function findPath(start, goal, grid)\n"}
                {"    "}<span class="text-cyan/80">{"local"}</span>{" openSet = MinHeap.new()\n"}
                {"    "}<span class="text-cyan/80">{"local"}</span>{" cameFrom = "}{"{}"}{"\n"}
                {"    "}<span class="text-cyan/80">{"local"}</span>{" gScore = "}{"{"}{"[start] = 0"}{" }"}{"\n"}
                {"\n"}
                {"    openSet:insert(start, heuristic(start, goal))\n"}
                {"\n"}
                {"    "}<span class="text-cyan/80">{"while"}</span>{" not openSet:isEmpty() "}<span class="text-cyan/80">{"do"}</span>{"\n"}
                {"        "}<span class="text-cyan/80">{"local"}</span>{" current = openSet:extractMin()\n"}
                {"\n"}
                {"        "}<span class="text-cyan/80">{"if"}</span>{" current == goal "}<span class="text-cyan/80">{"then"}</span>{"\n"}
                {"            "}<span class="text-cyan/80">{"return"}</span>{" reconstructPath(cameFrom, current)\n"}
                {"        "}<span class="text-cyan/80">{"end"}</span>{"\n"}
                {"\n"}
                {"        "}<span class="text-cyan/80">{"for"}</span>{" _, neighbor "}<span class="text-cyan/80">{"in"}</span>{" grid:getNeighbors(current) "}<span class="text-cyan/80">{"do"}</span>{"\n"}
                {"            "}<span class="text-cyan/80">{"local"}</span>{" tentative = gScore[current] + cost(current, neighbor)\n"}
                {"\n"}
                {"            "}<span class="text-cyan/80">{"if"}</span>{" tentative < (gScore[neighbor] or math.huge) "}<span class="text-cyan/80">{"then"}</span>{"\n"}
                {"                cameFrom[neighbor] = current\n"}
                {"                gScore[neighbor] = tentative\n"}
                {"                openSet:insert(neighbor, tentative + heuristic(neighbor, goal))\n"}
                {"            "}<span class="text-cyan/80">{"end"}</span>{"\n"}
                {"        "}<span class="text-cyan/80">{"end"}</span>{"\n"}
                {"    "}<span class="text-cyan/80">{"end"}</span>{"\n"}
                {"\n"}
                {"    "}<span class="text-cyan/80">{"return"}</span>{" nil "}<span class="text-text-muted">{"-- No valid path"}</span>{"\n"}
                <span class="text-cyan/80">{"end"}</span>
              </pre>
            </div>
          </div>
        </div>
      </section>

      <div class="section-divider" />

      {/* ===== PHILOSOPHY SECTION ===== */}
      <section id="philosophy" class="max-w-6xl mx-auto px-6 py-28">
        <div class="flex items-center gap-3 mb-4 fade-in">
          <span class="text-xs font-mono text-cyan tracking-[0.2em] uppercase">03</span>
          <div class="h-[1px] w-8 bg-cyan opacity-40" />
          <span class="text-xs font-mono text-text-muted tracking-[0.15em] uppercase">Methodology</span>
        </div>
        <h2 class="text-3xl font-semibold tracking-tight mb-16 fade-in">The Clean Code Standard</h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Principle 1 */}
          <div class="glass-card rounded-lg p-8 fade-in fade-in-delay-1">
            <div class="text-4xl font-mono font-light text-border-light mb-6">01</div>
            <h3 class="text-lg font-medium mb-3">Single-Script Architecture</h3>
            <p class="text-text-secondary text-sm leading-relaxed">
              Consolidating related logic into unified, self-contained modules that
              minimize cross-script dependencies. Each system operates as an independent
              unit with clearly defined interfaces and predictable state management.
            </p>
          </div>

          {/* Principle 2 */}
          <div class="glass-card rounded-lg p-8 fade-in fade-in-delay-2">
            <div class="text-4xl font-mono font-light text-border-light mb-6">02</div>
            <h3 class="text-lg font-medium mb-3">DRY-Principle Logic</h3>
            <p class="text-text-secondary text-sm leading-relaxed">
              Every piece of knowledge has a single, unambiguous representation within
              the system. Shared behaviors are abstracted into reusable services, utility
              modules, and inherited base classes&mdash;eliminating code duplication at every level.
            </p>
          </div>

          {/* Principle 3 */}
          <div class="glass-card rounded-lg p-8 fade-in fade-in-delay-3">
            <div class="text-4xl font-mono font-light text-border-light mb-6">03</div>
            <h3 class="text-lg font-medium mb-3">Scalable Data Structures</h3>
            <p class="text-text-secondary text-sm leading-relaxed">
              Choosing the right data structure for each problem&mdash;from spatial
              hash maps for entity lookups to priority queues for scheduling.
              Performance-critical systems demand intentional, benchmark-validated choices.
            </p>
          </div>
        </div>

        {/* Philosophy quote */}
        <div class="mt-16 glass-card rounded-lg p-8 border-l-2 border-l-cyan/30 fade-in fade-in-delay-4">
          <p class="text-text-secondary italic text-sm leading-relaxed max-w-3xl">
            "The goal isn't just code that works&mdash;it's code that communicates intent,
            respects system boundaries, and scales without rewriting. Architecture is a
            long-term investment, not a short-term convenience."
          </p>
        </div>
      </section>

      <div class="section-divider" />

      {/* ===== CONTACT & LEGAL FOOTER ===== */}
      <footer id="contact" class="bg-surface border-t border-border">
        <div class="max-w-6xl mx-auto px-6 py-20">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Left: Branding */}
            <div>
              <div class="flex items-center gap-2 mb-4">
                <div class="w-2 h-2 rounded-full bg-cyan shadow-[0_0_8px_rgba(0,242,255,0.5)]" />
                <span class="text-sm font-mono text-text-secondary tracking-wider">Systems.Engineer</span>
              </div>
              <p class="text-text-muted text-sm leading-relaxed">
                Senior Roblox Systems Engineer specializing in high-performance
                game architecture and scalable multiplayer systems.
              </p>
            </div>

            {/* Center: Links */}
            <div>
              <h4 class="text-xs font-mono text-text-muted tracking-[0.15em] uppercase mb-5">Connect</h4>
              <div class="flex flex-col gap-3">
                <a href="#" class="link-hover text-sm flex items-center gap-3 group">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                  <span>GitHub</span>
                  <svg class="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                </a>
                <a href="#" class="link-hover text-sm flex items-center gap-3 group">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286z" /></svg>
                  <span>Discord</span>
                  <svg class="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                </a>
              </div>
            </div>

            {/* Right: Contract Badge */}
            <div class="flex flex-col items-start md:items-end justify-between">
              <div class="badge-contract rounded-lg px-6 py-3 font-mono text-sm tracking-wider">
                <div class="flex items-center gap-2">
                  <div class="w-2 h-2 rounded-full bg-cyan animate-pulse" />
                  Available for Contract
                </div>
              </div>
              <p class="text-text-muted text-xs mt-6 md:text-right">
                Open to freelance projects, long-term contracts,
                <br />and technical consulting engagements.
              </p>
            </div>
          </div>

          {/* Bottom bar */}
          <div class="mt-16 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
            <p class="text-text-muted text-xs font-mono">
              &copy; {new Date().getFullYear()} Systems.Engineer. All rights reserved.
            </p>
            <div class="flex items-center gap-6">
              <a href="#" class="text-text-muted text-xs hover:text-text-secondary transition-colors">Privacy Policy</a>
              <a href="#" class="text-text-muted text-xs hover:text-text-secondary transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
