export type AnyThing = any

export class ServiceManagerFactoryFactory {
  public static instance: any

  static getInstance() {
    if (!this.instance) this.instance = new ServiceManagerFactoryFactory()
    return this.instance
  }

  run(data: AnyThing): AnyThing {
    return JSON.parse(JSON.stringify(eval(data)))
  }
}

