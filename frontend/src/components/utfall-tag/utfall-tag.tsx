import { useUtfall } from '@app/simple-api-state/use-utfall';
import type { UtfallEnum } from '@app/types/utfall';
import { Skeleton, Tag } from '@navikt/ds-react';

interface Props {
  utfall: UtfallEnum;
}

export const UtfallTag = ({ utfall }: Props) => {
  const { data = [], isLoading } = useUtfall();

  if (isLoading) {
    return <Skeleton variant="rounded" width={80} height={24} className="inline-block align-middle" />;
  }

  return (
    <Tag data-color="meta-purple" variant="outline">
      {data.find(({ id }) => id === utfall)?.navn ?? utfall}
    </Tag>
  );
};
