import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '../../components/ui/card';

export default function Home() {
  const tools = [
    {
      title: 'Farben',
      description: 'Stroop effect trainer. Flashes colors and words to improve reaction speed.',
      link: '/farben',
      icon: 'farben',
    },
    {
      title: 'Kettenrechner',
      description: 'Mental math chain calculator. Solve continuous operations.',
      link: '/kettenrechner',
      icon: 'kettenrechner',
    },
    {
      title: 'Timers',
      description: 'Interval timers and loop presets for various training sessions.',
      link: '/timers',
      icon: 'timers',
    },
    {
      title: 'Intervall',
      description: 'Set custom intervals for audio beep reminders.',
      link: '/intervall',
      icon: 'intervall',
    },
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'timers':
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        );
      case 'farben':
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
          </svg>
        );
      case 'kettenrechner':
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="4" y="4" width="16" height="16" rx="2" />
            <line x1="8" y1="12" x2="16" y2="12" />
            <line x1="12" y1="8" x2="12" y2="16" />
            <line x1="8" y1="8" x2="8" y2="8" />
            <line x1="16" y1="16" x2="16" y2="16" />
          </svg>
        );
      case 'intervall':
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2v20" />
            <path d="M2 12h20" />
            <path d="M12 2a10 10 0 0 1 10 10" />
            <path d="M2 12a10 10 0 0 1 10-10" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {tools.map((tool) => (
        <Link key={tool.title} to={tool.link} className="block group">
          <Card className="h-full bg-surface hover:bg-subtle/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-md border-black/5 hover:border-black/10">
            <CardHeader className="flex flex-row items-center gap-4 py-4 space-y-0">
              <div className="p-3 rounded-xl bg-canvas text-secondary group-hover:text-action transition-colors">
                {getIcon(tool.icon)}
              </div>
              <CardTitle className="text-lg font-bold text-primary">
                {tool.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-sm text-secondary leading-relaxed">
                {tool.description}
              </CardDescription>
            </CardContent>
          </Card>
        </Link>
      ))}
    </motion.div>
  );
}
