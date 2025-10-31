import { LucideIcon } from "lucide-react";

interface InterestCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href?: string;
}

export function InterestCard({ icon: Icon, title, description, href }: InterestCardProps) {
  return (
    href ? (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="block bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
      >
        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
          <Icon className="text-blue-600" size={24} />
        </div>
        <h3 className="mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </a>
    ) : (
      <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
          <Icon className="text-blue-600" size={24} />
        </div>
        <h3 className="mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    )
  );
}
