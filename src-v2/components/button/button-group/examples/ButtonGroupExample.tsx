'use client';

import { Button } from '@/components/button/Button';
import { ButtonGroup } from '@/components/button/button-group/ButtonGroup';

export function ButtonGroupExample() {
  return (
    <ButtonGroup aria-label="Calendar navigation">
      <Button theme="default">Previous</Button>
      <Button theme="default">Today</Button>
      <Button theme="default">Next</Button>
    </ButtonGroup>
  );
}
