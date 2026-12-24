import React from 'react';
import { Language } from '../lib/translation';
import MarketImage from './MarketImage';

interface ShopByNeedProps {
  onSelectGroup: (categoryKey: string, searchKey?: string) => void;
  language?: Language;
}

export default function ShopByNeed({ onSelectGroup, language = 'vi' }: ShopByNeedProps) {
  const isVi = language === 'vi';
  const groups = [
    {
      id: 'family',
      title: isVi ? 'Giỏ rau quả cho gia đình' : 'Family Weekly Basket',
      desc: isVi ? 'Rau mùa, trái cây địa phương và trứng tươi cho bữa ăn trong tuần.' : 'Seasonal vegetables, local fruits, and farm-fresh eggs.',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80',
      price: '299.000đ',
      cat: 'all',
      query: 'organic',
    },
    {
      id: 'office',
      title: isVi ? 'Hộp trái cây văn phòng' : 'Office Snack & Fruit Box',
      desc: isVi ? 'Trái cây dễ ăn, đã chọn lọc cho giờ nghỉ và họp nhóm.' : 'Easy-to-eat seasonal fruits and berries for workspace breaks.',
      image: 'https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?auto=format&fit=crop&w=400&q=80',
      price: '189.000đ',
      cat: 'fresh-fruits',
      query: 'mango',
    },
    {
      id: 'baby',
      title: isVi ? 'Lựa chọn cho trẻ nhỏ' : 'Baby-Friendly Picks',
      desc: isVi ? 'Rau xanh và trái cây có tuyên bố an toàn kèm hồ sơ bằng chứng rõ ràng.' : 'Greens and fruit with safety claims and clear evidence records.',
      image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=400&q=80',
      price: '120.000đ',
      cat: 'vegetables',
      query: 'spinach',
    },
    {
      id: 'dinner',
      title: isVi ? 'Nguyên liệu bữa tối nhanh' : 'Quick Dinner Ingredients',
      desc: isVi ? 'Cá phi lê, rau sạch và gia vị để nấu nhanh sau giờ làm.' : 'Fish fillet, clean vegetables, and herbs for quick dinners.',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80',
      price: '165.000đ',
      cat: 'meats',
      query: 'sea bass',
    },
    {
      id: 'gift',
      title: isVi ? 'Giỏ trái cây biếu tặng' : 'Premium Fruit Gifts',
      desc: isVi ? 'Xoài Cát Chu, dâu Đà Lạt và trái cây chọn lọc trong hộp quà lịch sự.' : 'Cat Chu mangoes, Đà Lạt berries, and selected fruit in gift packaging.',
      image: 'https://images.unsplash.com/photo-1596368708356-6e1e1025d434?auto=format&fit=crop&w=400&q=80',
      price: '450.000đ',
      cat: 'viet-fruits',
      query: 'strawberry',
    },
  ];

  const handleGroupClick = (cat: string, query: string) => {
    onSelectGroup(cat, query);
    document.getElementById('catalog-anchor')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-white py-12 border-b border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="text-xs font-black text-[#15803D] block mb-1">
            {isVi ? 'Gợi ý theo nhu cầu' : 'Tailored shopping'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#064E3B] ">
            {isVi ? 'Mua theo mục đích' : 'Shop by need'}
          </h2>
          <p className="text-xs text-gray-600 mt-1">
            {isVi ? 'Các nhóm sản phẩm được gợi ý theo bữa ăn, gia đình, văn phòng và quà tặng.' : 'Curated combinations for family meals, offices, children, and gifts.'}
          </p>
        </div>

        <div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-5">
          {groups.map((group) => (
            <div key={group.id} className="w-[72%] shrink-0 snap-center sm:w-auto bg-gray-50 border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between" id={`shop-need-${group.id}`}>
              <div>
                <div className="h-36 overflow-hidden relative">
                  <MarketImage src={group.image} alt={group.title} className="h-full w-full" tone="produce" />
                  <div className="absolute top-2 left-2 bg-black/70 text-xs font-black text-white px-2 py-0.5 rounded-full">
                    {isVi ? 'Từ' : 'From'} {group.price}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-extrabold text-sm text-gray-900 leading-snug">{group.title}</h3>
                  <p className="text-xs text-gray-600 mt-2 leading-relaxed">{group.desc}</p>
                </div>
              </div>
              <div className="p-4 pt-0">
                <button onClick={() => handleGroupClick(group.cat, group.query)} className="w-full bg-[#064E3B] hover:bg-emerald-900 text-white font-black min-h-11 text-sm rounded-md transition-all">
                  {isVi ? 'Xem gợi ý này' : 'Shop this list'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
