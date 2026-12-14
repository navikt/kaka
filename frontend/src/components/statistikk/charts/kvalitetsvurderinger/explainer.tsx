import { Heading, HelpText, type HelpTextProps, HStack } from '@navikt/ds-react';

interface Props {
  children: React.ReactNode;
}

interface CardTitleWithExplainerProps extends Props, Pick<HelpTextProps, 'placement'> {
  helpText: React.ReactNode;
}

export const CardTitleWithExplainer = ({ children, helpText, placement }: CardTitleWithExplainerProps) => (
  <Heading size="medium" align="center">
    <HStack gap="space-8" justify="center" align="center">
      {children}
      <HelpText placement={placement}>{helpText}</HelpText>
    </HStack>
  </Heading>
);
