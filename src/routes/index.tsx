import { Button } from '#/components/ui/button';
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return(
    <div className="flex flex-col items-center justify-center gap-2 min-h-screen">
      <h1 className="text-3xl font-bold">Image Background Remover</h1>
      <h1 className="text-2xl">The Best Image Background Remover on the Web</h1>
    <Button>Get Started Free</Button>  
    </div>
  );
}
