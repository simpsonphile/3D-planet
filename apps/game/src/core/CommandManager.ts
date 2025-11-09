type Mode = "movement" | "menu";

type Command = {
  actionName: string;
  downCommandFn?: () => void;
  upCommandFn?: () => void;
};

type Commands = Record<string, Command>;
type ModeCommands = Record<Mode, Commands>;

const getKeys = (keys: string | string[]): string[] => {
  if (!Array.isArray(keys)) return [keys];
  return keys;
};

const createEmptyModeCommands = (): ModeCommands => {
  const modes: Mode[] = ["movement", "menu"];

  return modes.reduce((acc, mode) => {
    acc[mode] = {};
    return acc;
  }, {} as ModeCommands);
};

export default class CommandManager {
  private modeStack: Mode[][];
  private commands: ModeCommands;

  constructor() {
    this.modeStack = [["movement"]];
    this.commands = createEmptyModeCommands();
  }

  resetCommands() {
    this.commands = createEmptyModeCommands();
  }

  checkIfModeEnabled(mode: Mode) {
    return this.getMode().includes(mode);
  }

  getMode() {
    return this.modeStack[this.modeStack.length - 1] || [];
  }

  getModeStack() {
    return [...this.modeStack];
  }

  checkIfModeExist(mode: Mode) {
    const keys = Object.keys(this.commands);
    const allValid = (Array.isArray(mode) ? mode : [mode]).every((m) =>
      keys.includes(m)
    );
    if (!allValid) {
      console.warn(`One or more modes do not exist:`, mode);
      return false;
    }
    return true;
  }

  hasModeInStack(mode: Mode) {
    return this.modeStack.some((modeGroup) => modeGroup.includes(mode));
  }

  setMode(mode: Mode) {
    if (!this.checkIfModeExist(mode)) return;
    this.modeStack.push(Array.isArray(mode) ? mode : [mode]);
  }

  popMode() {
    if (this.modeStack.length > 1) {
      this.modeStack.pop();
    } else {
      console.warn("Cannot pop initial mode");
    }
  }

  addCommand(
    mode: Mode,
    actionName: string,
    keys: string | string[],
    downCommandFn?: () => void,
    upCommandFn?: () => void
  ) {
    if (!this.commands[mode]) {
      this.commands[mode] = {};
    }

    getKeys(keys).forEach((key) => {
      this.commands[mode][key] = { actionName, downCommandFn, upCommandFn };
    });
  }

  executeDown(keys: string | string[]) {
    const modes = this.getMode();
    getKeys(keys).forEach((key) => {
      modes.forEach((mode) => {
        this.commands[mode]?.[key]?.downCommandFn?.();
      });
    });
  }

  executeUp(keys: string | string[]) {
    const modes = this.getMode();
    getKeys(keys).forEach((key) => {
      modes.forEach((mode) => {
        this.commands[mode]?.[key]?.upCommandFn?.();
      });
    });
  }
}
