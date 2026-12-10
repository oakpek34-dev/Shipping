export default function PaddedLayout({ children }: LayoutProps<"/">) {
  return <div className="mx-auto max-w-5xl p-4 lg:p-8">{children}</div>;
}
