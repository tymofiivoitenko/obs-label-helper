import { subscribe, getState } from '../../../store';

export const dynamic = 'force-dynamic';

export async function GET() {
  const encoder = new TextEncoder();
  let isClosed = false;

  const stream = new ReadableStream({
    start(controller) {
      // Send initial state immediately
      const state = getState();
      controller.enqueue(encoder.encode(`data: ${JSON.stringify(state)}\n\n`));

      // SSE ping to keep the connection alive — guard against closed controller
      const pingInterval = setInterval(() => {
        if (!isClosed) {
          try {
            controller.enqueue(encoder.encode(`:\n\n`));
          } catch {
            cleanup();
          }
        }
      }, 5000);

      // Subscribe to subsequent state changes
      const unsubscribe = subscribe((newState) => {
        if (!isClosed) {
          try {
            controller.enqueue(encoder.encode(`data: ${JSON.stringify(newState)}\n\n`));
          } catch {
            cleanup();
          }
        }
      });

      const cleanup = () => {
        if (!isClosed) {
          isClosed = true;
          clearInterval(pingInterval);
          unsubscribe();
        }
      };
    },
    cancel() {
      isClosed = true;
      console.log('Stream cancelled');
    }
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive',
    },
  });
}
