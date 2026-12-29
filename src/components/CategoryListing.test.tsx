import { renderToString } from 'react-dom/server';
import { expect, it } from 'vitest';
import { INITIAL_AUDIT_LOGS, INITIAL_COMPLAINTS, PRODUCTS } from '../data';
import { withStatus } from '../lib/governance';
import CategoryListing from './CategoryListing';

const products = withStatus({ products: PRODUCTS, complaints: INITIAL_COMPLAINTS, logs: INITIAL_AUDIT_LOGS });
const open = (list = products) => renderToString(<CategoryListing categoryKey="all" products={list} onAddToCart={() => {}} onSelectProduct={() => {}} />);
const shown = (html: string) => html.match(/id="inspect-/g)?.length ?? 0;

it('mở danh mục là thấy đủ 11 sản phẩm, kể cả giỏ quà 450.000đ', () => {
  expect(shown(open())).toBe(11);
  expect(open()).toContain('Không giới hạn');
});

it('mức cao nhất của thanh ngân sách theo giá cao nhất đang bán', () => {
  const html = open([...products, { ...products[0], id: 'moi', price: 600000 }]);
  expect(shown(html)).toBe(12);
  expect(html).toMatch(/max="600000"/);
});
