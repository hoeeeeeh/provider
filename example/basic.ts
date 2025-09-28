import { Provider, LIFECYCLE } from "../provider";

class ConfigService {
  static Metadata = {
    construct: () => new ConfigService()
  } as const;

  get(key: string) {
    const map: Record<string, string> = { GREETING: "Hello" };
    return map[key];
  }
}

class GreeterService {
  static Metadata = {
    construct: (provider: Provider) => {
      const config = provider.register(ConfigService).asSingleton();
      return new GreeterService(config);
    }
  } as const;

  constructor(private readonly config: ConfigService) {}

  greet(name: string) {
    return `${this.config.get("GREETING")}, ${name}!`;
  }
}

async function main() {
  const provider = new Provider();

  const greeter1 = provider.register(GreeterService).asSingleton();
  const greeter2 = provider.register(GreeterService).asSingleton();

  console.log("인스턴스가 같아야 해요.", greeter1 === greeter2);
  console.log(greeter1.greet("World"));

  class RandomService {
    static Metadata = {
      construct: () => ({ id: Math.random() })
    } as const;
  }
  const r1 = provider.register(RandomService as any).asTransient();
  const r2 = provider.register(RandomService as any).asTransient();
  console.log("transient 인스턴스가 달라야 해요.", r1.id !== r2.id);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});


