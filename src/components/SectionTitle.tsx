type Props = { children: string };


export default function SectionTitle({ children }: Props) {
  return (
    <div className="flex items-center justify-center gap-3 py-10">
      <span className="text-2xl text-bracket">[</span>
      <h2 className="text-xl sm:text-2xl font-medium text-foreground">{children}</h2>
      <span className="text-2xl text-bracket">]</span>
    </div>
  );
}
