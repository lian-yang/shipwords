import { createFileRoute } from '@tanstack/react-router';
import { gifHead } from '~/site/gif-page';
import { ToolPage } from './index';

export const Route = createFileRoute('/ai-kissing-gif')({
  head: () => gifHead('ai-kissing-gif'),
  component: () => <ToolPage gif="ai-kissing-gif" />,
});
