type ControlsOptions = {
  pollingInterval?: number;
  mouseSensitivity?: number;
  onKeyDown?: (keys: string[]) => void;
  onMouseMove?: (
    event: { deltaX: number; deltaY: number },
    keys: string[]
  ) => void;
  onMouseClick?: (event: MouseEvent, keys: string[]) => void;
  onMouseDown?: (event: MouseEvent, keys: string[]) => void;
  onRightMouseClick?: (event: MouseEvent, keys: string[]) => void;
  onKeyUp?: (key: string) => void;
  onWheel?: (direction: "up" | "down") => void;
};

export default class InputController {
  pollingInterval: number | null;
  controlsEnabled: boolean;
  mouseSensitivity: number;
  onKeyDown?: ControlsOptions["onKeyDown"];
  onMouseMove?: ControlsOptions["onMouseMove"];
  onMouseClick?: ControlsOptions["onMouseClick"];
  onMouseDown?: ControlsOptions["onMouseDown"];
  onRightMouseClick?: ControlsOptions["onRightMouseClick"];
  onKeyUp?: ControlsOptions["onKeyUp"];
  onWheel?: ControlsOptions["onWheel"];
  private key_map: Record<string, boolean>;

  constructor({
    mouseSensitivity = 0.1,
    onKeyDown,
    onMouseMove,
    onMouseClick,
    onMouseDown,
    onRightMouseClick,
    onKeyUp,
    onWheel,
  }: ControlsOptions) {
    this.pollingInterval = null;
    this.controlsEnabled = true;
    this.mouseSensitivity = mouseSensitivity;
    this.onKeyDown = onKeyDown;
    this.onMouseMove = onMouseMove;
    this.onMouseClick = onMouseClick;
    this.onMouseDown = onMouseDown;
    this.onRightMouseClick = onRightMouseClick;
    this.onKeyUp = onKeyUp;
    this.onWheel = onWheel;

    this.key_map = {};

    this.init();
    this.startPolling();
  }

  getKeyMap() {
    return Object.keys(this.key_map).filter(
      (key) => this.key_map[key] === true
    );
  }

  init() {
    document.addEventListener("keydown", (event) => {
      this.key_map[event.code] = true;
    });

    document.addEventListener("keyup", (event) => {
      this.key_map[event.code] = false;
      this?.onKeyUp?.(event.code);
    });

    document.addEventListener("mousemove", (e) => {
      if (!this.controlsEnabled) return;

      const event = {
        deltaX: e.movementX * this.mouseSensitivity,
        deltaY: e.movementY * this.mouseSensitivity,
      };

      this.onMouseMove?.(event, this.getKeyMap());
    });

    document.addEventListener("click", (event) => {
      if (!this.controlsEnabled) return;

      if (event.button === 0) {
        this.onMouseClick?.(event, this.getKeyMap());
      }
    });

    document.addEventListener("mousedown", (event) => {
      if (!this.controlsEnabled) return;

      if (event.button === 0) {
        this.onMouseDown?.(event, this.getKeyMap());
      }
    });

    document.addEventListener("wheel", (event) => {
      if (!this.controlsEnabled) return;

      this.onWheel?.(event.deltaY > 0 ? "up" : "down");
    });
  }

  setMouseSensitivity(multiplier = 1.0) {
    this.mouseSensitivity = multiplier;
  }

  setDefaultMouseSensitivity() {
    this.mouseSensitivity = 1.0;
  }

  startPolling() {
    if (this.pollingInterval) return;

    this.pollingInterval = setInterval(() => {
      if (!this.controlsEnabled) return;
      this?.onKeyDown?.(this.getKeyMap());
    }, 16);
  }

  stopPolling() {
    if (!this.pollingInterval) return;
    clearInterval(this.pollingInterval);
    this.pollingInterval = null;
  }

  setControlsEnabled(state: boolean) {
    this.controlsEnabled = state;
  }

  dispose() {
    this.stopPolling();
    //todo
    //   document.removeEventListener("keydown", this.onKeyDown);
    //   document.removeEventListener("keyup", this.onKeyUp);
    //   document.removeEventListener("mousemove", ...);
    //   document.removeEventListener("click", ...);
    //   document.removeEventListener("mousedown", ...);
    //   document.removeEventListener("wheel", ...);
  }
}
