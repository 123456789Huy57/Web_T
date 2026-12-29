import { expect, it } from 'vitest';
import { SUPPLIERS } from '../data';

it('nhà cung cấp không mang điểm hay hạng tự đặt', () => {
  for (const s of Object.values(SUPPLIERS)) {
    expect(Object.keys(s)).not.toContain('reputationScore');
    expect(Object.keys(s)).not.toContain('governanceTier');
  }
});
