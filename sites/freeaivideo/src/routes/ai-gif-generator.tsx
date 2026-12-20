import { createFileRoute } from '@tanstack/react-router';
import { gifHead } from '~/site/gif-page';
import { ToolPage } from './index';

export const Route = createFileRoute('/ai-gif-generator')({
  head: () => gifHead('ai-gif-generator'),
  component: () => <ToolPage gif="ai-gif-generator" />,
});
