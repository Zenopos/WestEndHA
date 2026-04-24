interface CallFABProps {
  phone: string;
}

export const CallFAB = ({ phone }: CallFABProps) => {
  return (
    <a
      href={`tel:${phone}`}
      className="fixed bottom-6 right-6 z-[999] bg-nucleus-primary text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 active:scale-90 transition-all border-2 border-white"
    >
      <div className="w-3 h-3 bg-white rounded-full animate-ping" />
      <span className="font-black tracking-tight text-lg">CALL NOW</span>
    </a>
  );
};