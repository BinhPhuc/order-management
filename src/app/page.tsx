import { Button } from "@/components/ui/button";
import { env } from "@/data/env/server";

export default function Home() {
  return (
    <main>
      <h1>Welcome to Order Management</h1>
      <Button className="bg-slate-300">Click Me {env.DB_NAME}</Button>
    </main>
  );
}
