type PointerLockProps = {
  domElement: HTMLElement;
  onChange: (state: boolean) => void;
};

export default class PointerLock {
  domElement: HTMLElement;
  onChange?: (state: boolean) => void;
  private lastPointerLockActivationTimestamp: number | null;

  constructor({ domElement, onChange }: PointerLockProps) {
    this.lastPointerLockActivationTimestamp = null;
    this.domElement = domElement;
    this.onChange = onChange;
  }

  _canRequestLock() {
    const now = performance.now();

    return !(
      this.lastPointerLockActivationTimestamp !== null &&
      now - this.lastPointerLockActivationTimestamp < 1000
    );
  }

  init() {
    console.log("init");
    this.domElement.addEventListener("click", async () => {
      if (window.commandManager.checkIfModeEnabled("menu")) return;
      this.requestPointerLock();
    });

    document.addEventListener(
      "pointerlockchange",
      this.onPointerLockChange.bind(this),
      false
    );

    document.addEventListener(
      "pointerlockerror",
      this.onPointerLockError.bind(this),
      false
    );
  }

  requestPointerLock() {
    if (!this._canRequestLock()) return;
    this.domElement.requestPointerLock();
  }

  exitPointerLock() {
    if (document.exitPointerLock) {
      this.domElement.exitPointerLock();
    }
  }

  isPointerLocked() {
    return document.pointerLockElement === this.domElement;
  }

  onPointerLockChange() {
    console.log("on PointerLock change");
    this.lastPointerLockActivationTimestamp = performance.now();
    if (!this.isPointerLocked()) {
      this.onChange?.(false);
    } else {
      this.onChange?.(true);
    }
  }

  onPointerLockError() {
    console.error("Error while attempting to lock the pointer.");
  }
}
