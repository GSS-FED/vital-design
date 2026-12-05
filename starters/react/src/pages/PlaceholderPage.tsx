import { Card, CardHeader, CardTitle } from '@/components/card/Card';
import { EmptyState } from '../components/EmptyState';
import { PageHeader } from '../components/PageHeader';
import { AppShell } from '../components/layout/AppShell';

/** 尚未實作的選單：保留頁首與卡片標題列，內容放空狀態並撐滿（empty-state.md card 變體） */
export function PlaceholderPage({
  title,
  cardTitle,
  message,
}: {
  title: string;
  cardTitle: string;
  message: string;
}) {
  return (
    <AppShell header={<PageHeader title={title} />}>
      <Card className="flex-1">
        <CardHeader>
          <CardTitle className="text-h3 font-medium text-grayscale-opacity-900">
            {cardTitle}
          </CardTitle>
        </CardHeader>
        <EmptyState message={message} />
      </Card>
    </AppShell>
  );
}
