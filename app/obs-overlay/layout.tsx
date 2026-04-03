export default function OBSOverlayLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <style>{`
        /* Hide Next.js dev overlay indicators */
        nextjs-portal,
        [data-nextjs-dialog-overlay],
        [data-nextjs-toast],
        #__next-build-watcher,
        #__next-dev-overlay,
        next-route-announcer {
          display: none !important;
        }
      `}</style>
    </>
  );
}
