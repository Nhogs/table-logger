import type { Dyer } from "@/types";

export class TableLogger {
  private _dyer: Dyer;

  constructor({ dyer }: { dyer?: Dyer } = {}) {
    this._dyer = dyer ?? ((text) => text);
  }

  get dyer(): Dyer {
    return this._dyer;
  }

  set dyer(dyer: Dyer) {
    this._dyer = dyer;
  }

  log(msg: string) {
    console.log(this._dyer(msg));
  }
}
