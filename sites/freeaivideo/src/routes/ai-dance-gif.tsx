import { createFileRoute } from '@tanstack/react-router';
import { gifHead } from '~/site/gif-page';
import { ToolPage } from './index';

export const Route = createFileRoute('/ai-dance-gif')({
  head: () => gifHead('ai-dance-gif'),
  component: () => <ToolPage gif="ai-dance-gif" />,
});
