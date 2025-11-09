import defaultKeyConfig, {
  type DefaultKeyConfig,
} from "@game/data/defaultKeyConfig";
import merge from "lodash/merge";

const LOCAL_STORAGE_KEY = "keyConfig";

type KeyConfigType = typeof defaultKeyConfig;
type TypeKey = keyof KeyConfigType;
type ActionKey<T extends TypeKey> = keyof KeyConfigType[T];

class KeyConfig {
  keyConfig: typeof defaultKeyConfig;

  constructor() {
    const stored = this.getFromLocalStorage();

    this.keyConfig = merge({}, defaultKeyConfig, stored);

    this.setInLocalStorage();
  }

  reset() {
    this.keyConfig = defaultKeyConfig;
    this.setInLocalStorage();
  }

  get() {
    return this.keyConfig;
  }

  checkType(type: TypeKey) {
    return Object.keys(this.keyConfig).includes(type);
  }

  checkAction<T extends TypeKey>(type: T, action: ActionKey<T>) {
    return action in this.keyConfig[type];
  }

  update<T extends TypeKey>(
    type: T,
    action: ActionKey<T>,
    values: DefaultKeyConfig[T][typeof action]
  ) {
    if (this.checkType(type) && this.checkAction(type, action)) {
      this.keyConfig[type][action] = values;
      this.setInLocalStorage();
    }
  }

  getFromLocalStorage(): typeof defaultKeyConfig | false {
    try {
      const value = window.localStorage.getItem(LOCAL_STORAGE_KEY);
      if (value) return JSON.parse(value);
    } catch {
      return false;
    }
    return false;
  }

  setInLocalStorage() {
    window.localStorage.setItem(
      LOCAL_STORAGE_KEY,
      JSON.stringify(this.keyConfig)
    );
  }
}

export default KeyConfig;
