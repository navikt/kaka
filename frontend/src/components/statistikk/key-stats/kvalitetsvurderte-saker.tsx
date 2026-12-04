import { getHasKvalitetsvurderingFilter } from '@app/components/statistikk/filters/relevant';
import { useFilteredFor2027OrLater } from '@app/components/statistikk/hooks/use-is-2027-or-later';
import { KvalitetsvurderingVersion } from '@app/types/saksdata';
import type { ISaksdata } from '@app/types/statistics/common';
import { HelpText, Tag } from '@navikt/ds-react';
import { type JSX, useMemo } from 'react';
import { cleanNumberDisplay } from './formatting';
import { HelpTextContent, KeyContent, KeyLabelWithHelpText, KeyNumber } from './styled-components';

interface Props {
  stats: ISaksdata[];
  version: KvalitetsvurderingVersion;
}

export const TotalProcessed = ({ stats, version }: Props) => {
  const is2027OrLater = useFilteredFor2027OrLater();
  const filter = getHasKvalitetsvurderingFilter(version);
  const count = useMemo(() => stats.filter(filter).length, [stats, filter]);

  return (
    <KeyContent>
      <KeyNumber>{cleanNumberDisplay(count)}</KeyNumber>

      <KeyLabelWithHelpText>
        Kvalitetsvurderte {is2027OrLater ? 'klager' : 'saker'}
        <HelpText placement="bottom">
          <HelpTextContent>{getText(version, is2027OrLater)}</HelpTextContent>
        </HelpText>
      </KeyLabelWithHelpText>
    </KeyContent>
  );
};

const getText = (version: KvalitetsvurderingVersion, is2027OrLater: boolean): JSX.Element => {
  switch (version) {
    case KvalitetsvurderingVersion.V1:
    case KvalitetsvurderingVersion.V2:
      return TEXT_V1_V2;
    case KvalitetsvurderingVersion.V3:
      return is2027OrLater ? TEXT_V3_2027_OR_LATER : TEXT_V3;
  }
};

const UtfallTag = ({ children }: { children: string }) => (
  <Tag data-color="meta-purple" variant="outline">
    {children}
  </Tag>
);

const TEXT_V1_V2 = (
  <>
    Kvalitetsvurderte saker inkluderer kun saker som er kvalitetsvurdert. Sakene inkluderer ikke saker med utfall{' '}
    <UtfallTag>Henlagt</UtfallTag>, <UtfallTag>Trukket</UtfallTag>, <UtfallTag>Retur</UtfallTag> eller{' '}
    <UtfallTag>Ugunst (ugyldig)</UtfallTag>.
  </>
);

const TEXT_V3 = (
  <>
    Kvalitetsvurderte saker inkluderer kun saker som er kvalitetsvurdert. Sakene inkluderer ikke saker med utfall{' '}
    <UtfallTag>Henlagt</UtfallTag>, <UtfallTag>Trukket</UtfallTag> eller <UtfallTag>Retur</UtfallTag>.
  </>
);

const TEXT_V3_2027_OR_LATER = (
  <>
    Kun klager som er kvalitetsvurdert inngår. Klager med utfall <UtfallTag>Henlagt</UtfallTag>,{' '}
    <UtfallTag>Trukket</UtfallTag> eller <UtfallTag>Retur</UtfallTag>
    er ikke inkludert.
  </>
);
