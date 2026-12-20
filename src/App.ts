import { PinballTableController } from "./engine/PinballTableController";
import { Hub3DShowcase } from "./hub/Hub3D";
import { getSavedBestScore, TABLE_ORDER, TABLE_THEMES } from "./tables/tableConfigs";
import type { HudState, TableId } from "./types";

function formatScore(n: number): string {
  return Math.floor(n).toLocaleString("en-US");
}

export function parseTableFromUrl(): TableId | null {
  const hash = window.location.hash.replace(/^#/, "").trim().toLowerCase();
  const q = new URLSearchParams(window.location.search).get("table")?.trim().toLowerCase() ?? "";
  const val = hash || q;
  if (val === "plasma" || val === "neon-gravity" || val === "quantum" || val === "chillblazer") return val;
  return null;
}

export class PinballArcadeApp {
  private readonly root: HTMLElement;
  private hubShowcase: Hub3DShowcase | null = null;
  private activeTable: PinballTableController | null = null;
  private activeTableId: TableId | null = null;
  private fullscreenTried = false;

  // Multi-touch pointer tracking
  private actionPointerActive = false;
  private actionReleaseCleanup: (() => void) | null = null;
  private leftPointers = new Set<number>();
  private rightPointers = new Set<number>();

  // HUD refs
  private scoreEl: HTMLElement | null = null;
  private bestEl: HTMLElement | null = null;
  private ballEl: HTMLElement | null = null;
  private multEl: HTMLElement | null = null;
  private tickerEl: HTMLElement | null = null;
  private camBtn: HTMLButtonElement | null = null;
  private sfxBtn: HTMLButtonElement | null = null;
  private actionBtn: HTMLButtonElement | null = null;
  private gameOverOverlay: HTMLElement | null = null;
  private gameOverScoreEl: HTMLElement | null = null;

  constructor(root: HTMLElement) {
    this.root = root;
    window.addEventListener("resize", this.handleResize);
    window.addEventListener("keydown", this.handleKeyDown);
    window.addEventListener("keyup", this.handleKeyUp);
    window.addEventListener("hashchange", this.handleHashChange);

    const initial = parseTableFromUrl();
    if (initial) {
      this.openTable(initial, false);
    } else {
      this.openHub(false);
    }
  }

  private tryAutoFullscreen(): void {
    if (this.fullscreenTried) return;
    this.fullscreenTried = true;
    try {
      const el = document.documentElement;
      if (!document.fullscreenElement && el.requestFullscreen) {
        void el.requestFullscreen().catch(() => {});
      }
    } catch {
      // ignore if unsupported
    }
  }

  private toggleFullscreen(): void {
    try {
      if (!document.fullscreenElement) {
        void document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        void document.exitFullscreen?.().catch(() => {});
      }
    } catch {
      // ignore
    }
  }

  private teardownCurrent(): void {
    this.actionReleaseCleanup?.();
    this.actionReleaseCleanup = null;
    this.actionPointerActive = false;
    this.leftPointers.clear();
    this.rightPointers.clear();
    if (this.hubShowcase) {
      this.hubShowcase.dispose();
      this.hubShowcase = null;
    }
    if (this.activeTable) {
      this.activeTable.dispose();
      this.activeTable = null;
    }
    this.activeTableId = null;
    this.scoreEl = null;
    this.bestEl = null;
    this.ballEl = null;
    this.multEl = null;
    this.tickerEl = null;
    this.camBtn = null;
    this.sfxBtn = null;
    this.actionBtn = null;
    this.gameOverOverlay = null;
    this.gameOverScoreEl = null;
    this.root.innerHTML = "";
  }

  public openHub(updateHash = true): void {
    this.teardownCurrent();
    if (updateHash && window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }

    const wrap = document.createElement("div");
    wrap.className = "hub-screen";

    const bg3d = document.createElement("div");
    bg3d.className = "hub-canvas-layer";
    wrap.appendChild(bg3d);

    const ui = document.createElement("div");
    ui.className = "hub-ui";

    const header = document.createElement("header");
    header.className = "hub-header";
    header.innerHTML =
      '<div class="hub-badge">3D WEBGL ARCADE · THREE.JS</div>' +
      '<h1 class="hub-title">PINBALL ARCADE</h1>' +
      '<p class="hub-sub">Choose your 3D cabinet — tap any table to play</p>';
    ui.appendChild(header);

    const cardsWrap = document.createElement("div");
    cardsWrap.className = "hub-cards";

    for (const id of TABLE_ORDER) {
      const theme = TABLE_THEMES[id];
      const best = getSavedBestScore(id);

      const card = document.createElement("div");
      card.className = "table-card";
      card.dataset.table = id;
      card.style.setProperty("--primary", theme.primaryHex);
      card.style.setProperty("--secondary", theme.secondaryHex);

      card.innerHTML =
        '<div class="card-top">' +
          '<span class="card-pill">' + theme.badgeText + '</span>' +
          '<span class="card-best">BEST <strong>' + formatScore(best) + '</strong></span>' +
        '</div>' +
        '<h2 class="card-title">' + theme.name + '</h2>' +
        '<p class="card-tagline">' + theme.tagline + '</p>' +
        '<div class="card-footer">' +
          '<span class="card-sub">' + theme.subtitle + '</span>' +
          '<button class="play-btn" type="button">PLAY 3D ▶</button>' +
        '</div>';

      card.addEventListener("pointerenter", () => this.hubShowcase?.setPreviewTable(id));
      card.addEventListener("click", () => {
        this.tryAutoFullscreen();
        this.openTable(id, true);
      });
      cardsWrap.appendChild(card);
    }

    ui.appendChild(cardsWrap);
    wrap.appendChild(ui);
    this.root.appendChild(wrap);

    this.hubShowcase = new Hub3DShowcase(bg3d);
  }

  public openTable(tableId: TableId, updateHash = true): void {
    this.teardownCurrent();
    this.activeTableId = tableId;
    if (updateHash) {
      const targetHash = "#" + tableId;
      if (window.location.hash !== targetHash) {
        history.replaceState(null, "", targetHash);
      }
    }

    const theme = TABLE_THEMES[tableId];
    const screen = document.createElement("div");
    screen.className = "game-screen";
    screen.style.setProperty("--primary", theme.primaryHex);
    screen.style.setProperty("--secondary", theme.secondaryHex);

    // 3D WebGL stage
    const stage = document.createElement("div");
    stage.className = "stage-3d";
    screen.appendChild(stage);

    // Full-screen multi-touch flipper layer (left half = Left Flipper, right half = Right Flipper)
    const touchLayer = document.createElement("div");
    touchLayer.className = "touch-layer";
    touchLayer.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      this.tryAutoFullscreen();
      const rect = touchLayer.getBoundingClientRect();
      const isLeft = e.clientX - rect.left < rect.width * 0.5;
      if (isLeft) {
        this.leftPointers.add(e.pointerId);
        this.activeTable?.setLeftFlipper(true);
      } else {
        this.rightPointers.add(e.pointerId);
        this.activeTable?.setRightFlipper(true);
      }
      try {
        touchLayer.setPointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    });
    const releasePointer = (e: PointerEvent) => {
      if (this.leftPointers.delete(e.pointerId) && this.leftPointers.size === 0) {
        this.activeTable?.setLeftFlipper(false);
      }
      if (this.rightPointers.delete(e.pointerId) && this.rightPointers.size === 0) {
        this.activeTable?.setRightFlipper(false);
      }
    };
    touchLayer.addEventListener("pointerup", releasePointer);
    touchLayer.addEventListener("pointercancel", releasePointer);
    screen.appendChild(touchLayer);

    // Compact Top Glassmorphic HUD Bar
    const hud = document.createElement("div");
    hud.className = "hud-bar";
    hud.innerHTML =
      '<div class="hud-row hud-row-top">' +
        '<button class="hud-btn hud-back" type="button" id="btn-tables">◀ TABLES</button>' +
        '<div class="hud-title-wrap">' +
          '<span class="hud-table-name">' + theme.name + '</span>' +
          '<span class="hud-ticker" id="hud-ticker">READY</span>' +
        '</div>' +
        '<div class="hud-actions">' +
          '<button class="hud-btn" type="button" id="btn-cam">CAM 3D</button>' +
          '<button class="hud-btn" type="button" id="btn-fs" title="Fullscreen">⛶</button>' +
          '<button class="hud-btn" type="button" id="btn-sfx">SFX</button>' +
        '</div>' +
      '</div>' +
      '<div class="hud-row hud-row-stats">' +
        '<div class="stat-pill"><span class="stat-lbl">SCORE</span><strong id="hud-score">0</strong></div>' +
        '<div class="stat-pill"><span class="stat-lbl">BEST</span><strong id="hud-best">0</strong></div>' +
        '<div class="stat-pill stat-mini"><span class="stat-lbl">BALL</span><strong id="hud-ball">1/3</strong></div>' +
        '<div class="stat-pill stat-mini"><span class="stat-lbl">MULT</span><strong id="hud-mult">1X</strong></div>' +
      '</div>';
    screen.appendChild(hud);

    // Bottom Touch Control Bar (Left indicator · Center Launch/Nudge thumb button · Right indicator)
    const bottomBar = document.createElement("div");
    bottomBar.className = "bottom-bar";
    bottomBar.innerHTML =
      '<div class="flip-hint">◀ L FLIP</div>' +
      '<button class="action-btn" type="button" id="btn-action">HOLD TO LAUNCH</button>' +
      '<div class="flip-hint">R FLIP ▶</div>';
    screen.appendChild(bottomBar);

    // Game Over Overlay (hidden until ball 3 drains)
    const over = document.createElement("div");
    over.className = "gameover-overlay hidden";
    over.innerHTML =
      '<div class="gameover-card">' +
        '<div class="gameover-badge">SESSION COMPLETE</div>' +
        '<h2>GAME OVER</h2>' +
        '<div class="gameover-score" id="gameover-score">0</div>' +
        '<div class="gameover-btns">' +
          '<button class="play-btn" type="button" id="btn-replay">PLAY AGAIN</button>' +
          '<button class="hud-btn" type="button" id="btn-over-tables">◀ ALL TABLES</button>' +
        '</div>' +
      '</div>';
    screen.appendChild(over);

    this.root.appendChild(screen);

    this.scoreEl = screen.querySelector("#hud-score");
    this.bestEl = screen.querySelector("#hud-best");
    this.ballEl = screen.querySelector("#hud-ball");
    this.multEl = screen.querySelector("#hud-mult");
    this.tickerEl = screen.querySelector("#hud-ticker");
    this.camBtn = screen.querySelector("#btn-cam");
    this.sfxBtn = screen.querySelector("#btn-sfx");
    this.actionBtn = screen.querySelector("#btn-action");
    this.gameOverOverlay = over;
    this.gameOverScoreEl = screen.querySelector("#gameover-score");

    screen.querySelector("#btn-tables")?.addEventListener("click", (e) => {
      e.stopPropagation();
      this.openHub(true);
    });
    this.camBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      this.activeTable?.toggleCameraMode();
    });
    screen.querySelector("#btn-fs")?.addEventListener("click", (e) => {
      e.stopPropagation();
      this.toggleFullscreen();
    });
    this.sfxBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      this.activeTable?.toggleMute();
    });

    // Bottom center thumb button: hold to launch / tap to nudge
    this.actionBtn?.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.tryAutoFullscreen();
      this.activeTable?.startPlunger();
      this.actionPointerActive = true;
      this.actionBtn?.classList.add("pressed");
    });
    const endAction = (e: PointerEvent) => {
      e.preventDefault();
      e.stopPropagation();
      this.activeTable?.endPlunger();
      this.actionBtn?.classList.remove("pressed");
    };
    this.actionBtn?.addEventListener("pointerup", endAction);
    this.actionBtn?.addEventListener("pointercancel", endAction);
    // No pointerleave release: sliding the thumb slightly off the button keeps charging.
    // Window-level release guarantees the plunger fires wherever the finger lifts.
    const windowRelease = () => {
      if (!this.actionPointerActive) return;
      this.actionPointerActive = false;
      this.activeTable?.endPlunger();
      this.actionBtn?.classList.remove("pressed");
    };
    window.addEventListener("pointerup", windowRelease);
    window.addEventListener("pointercancel", windowRelease);
    this.actionReleaseCleanup = () => {
      window.removeEventListener("pointerup", windowRelease);
      window.removeEventListener("pointercancel", windowRelease);
    };

    screen.querySelector("#btn-replay")?.addEventListener("click", () => {
      this.activeTable?.startNewGame();
    });
    screen.querySelector("#btn-over-tables")?.addEventListener("click", () => {
      this.openHub(true);
    });

    this.activeTable = new PinballTableController(stage, tableId, (state) => this.renderHud(state));
  }

  private renderHud(s: HudState): void {
    if (this.scoreEl) this.scoreEl.textContent = formatScore(s.score);
    if (this.bestEl) this.bestEl.textContent = formatScore(s.bestScore);
    if (this.ballEl) this.ballEl.textContent = s.ballNumber + "/" + s.totalBalls;
    if (this.multEl) this.multEl.textContent = s.multiplier + "X";
    if (this.tickerEl) {
      const saveTag = s.ballSaveRemaining > 0 && !s.ballInShooter ? " · SAVE " + s.ballSaveRemaining + "S" : "";
      this.tickerEl.textContent = s.eventText + saveTag;
    }
    if (this.camBtn) {
      this.camBtn.textContent = s.cameraMode === "3d" ? "CAM 3D" : "CAM HIGH";
    }
    if (this.sfxBtn) {
      this.sfxBtn.textContent = s.muted ? "MUTE" : "SFX";
      this.sfxBtn.classList.toggle("muted", s.muted);
    }
    if (this.actionBtn) {
      this.actionBtn.textContent = s.gameOver
        ? "PLAY AGAIN"
        : s.ballInShooter
        ? "HOLD TO LAUNCH"
        : "NUDGE";
      this.actionBtn.classList.toggle("launch-ready", s.ballInShooter);
    }
    if (this.gameOverOverlay && this.gameOverScoreEl) {
      this.gameOverOverlay.classList.toggle("hidden", !s.gameOver);
      this.gameOverScoreEl.textContent = formatScore(s.score);
    }
  }

  private handleResize = (): void => {
    this.hubShowcase?.resize();
    this.activeTable?.resize();
  };

  private handleHashChange = (): void => {
    const id = parseTableFromUrl();
    if (id && id !== this.activeTableId) {
      this.openTable(id, false);
    } else if (!id && this.activeTableId !== null) {
      this.openHub(false);
    }
  };

  private handleKeyDown = (e: KeyboardEvent): void => {
    if (!this.activeTable) return;
    if (e.repeat) return;
    const k = e.key.toLowerCase();
    if (k === "z" || k === "arrowleft" || k === "a") {
      e.preventDefault();
      this.activeTable.setLeftFlipper(true);
    } else if (k === "/" || k === "arrowright" || k === "d") {
      e.preventDefault();
      this.activeTable.setRightFlipper(true);
    } else if (k === " " || k === "arrowdown") {
      e.preventDefault();
      this.activeTable.startPlunger();
    } else if (k === "shift" || k === "w" || k === "arrowup") {
      e.preventDefault();
      this.activeTable.nudge();
    } else if (k === "c") {
      this.activeTable.toggleCameraMode();
    } else if (k === "m") {
      this.activeTable.toggleMute();
    }
  };

  private handleKeyUp = (e: KeyboardEvent): void => {
    if (!this.activeTable) return;
    const k = e.key.toLowerCase();
    if (k === "z" || k === "arrowleft" || k === "a") {
      this.activeTable.setLeftFlipper(false);
    } else if (k === "/" || k === "arrowright" || k === "d") {
      this.activeTable.setRightFlipper(false);
    } else if (k === " " || k === "arrowdown") {
      this.activeTable.endPlunger();
    }
  };
}
