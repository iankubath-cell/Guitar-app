import React from 'react';
import type { Track } from '../data/tracks';
import { AcousticGuitar } from '../guitar/variants/AcousticGuitar';
import { ClassicalGuitar } from '../guitar/variants/ClassicalGuitar';
import { ElectricGuitar } from '../guitar/variants/ElectricGuitar';
import { SemiHollowGuitar } from '../guitar/variants/SemiHollowGuitar';

interface Props {
  guitarType: Track['guitarType'];
}

export const GuitarVisual: React.FC<Props> = ({ guitarType }) => {
  switch (guitarType) {
    case 'electric':
      return <ElectricGuitar />;
    case 'classical':
      return <ClassicalGuitar />;
    case 'semiHollow':
      return <SemiHollowGuitar />;
    default:
      return <AcousticGuitar />;
  }
};
