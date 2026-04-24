interface LocalAnchorProps {
  service: string;
  neighborhood: string;
}

export const LocalAnchor = ({ service, neighborhood }: LocalAnchorProps) => {
  return (
    <h2 className="text-2xl font-bold text-slate-800">
      Expert {service} in <span className="text-blue-600">{neighborhood}</span>
    </h2>
  );
};