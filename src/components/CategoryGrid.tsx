import React from 'react';
import { Language } from '../lib/translation';
import MarketImage from './MarketImage';

interface CategoryGridProps {
  onSelectCategory: (categoryKey: string, searchKey?: string) => void;
  activeCategory: string;
  language?: Language;
}

export default function CategoryGrid({ onSelectCategory, activeCategory, language = 'vi' }: CategoryGridProps) {
  const isVi = language === 'vi';
  const categories = [
    { id: 'fresh-fruits', name: isVi ? 'Trái cây tươi' : 'Fresh Fruits', image: 'https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?auto=format&fit=crop&w=400&q=80', chips: isVi ? ['Dâu', 'Cam', 'Chuối'] : ['Berries', 'Oranges', 'Bananas'], productFilter: 'fresh-fruits' },
    { id: 'viet-fruits', name: isVi ? 'Trái cây Việt Nam' : 'Vietnamese Fruits', image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=400&q=80', chips: isVi ? ['Xoài Cát Chu', 'Dâu Đà Lạt', 'Dừa Bến Tre'] : ['Cat Chu Mango', 'Đà Lạt Strawberries', 'Ben Tre Coconut'], productFilter: 'viet-fruits' },
    { id: 'organic', name: isVi ? 'Thực phẩm hữu cơ' : 'Organic Food', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80', chips: isVi ? ['Gạo lứt', 'Rau hữu cơ', 'Trứng'] : ['Brown Rice', 'Organic greens', 'Eggs'], productFilter: 'organic' },
    { id: 'vegetables', name: isVi ? 'Rau và nấm' : 'Vegetables & Mushrooms', image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400&q=80', chips: isVi ? ['Rau muống', 'Nấm', 'Rau xanh'] : ['Spinach', 'Mushrooms', 'Greens'], productFilter: 'vegetables' },
    { id: 'meats', name: isVi ? 'Thịt, trứng và hải sản' : 'Meat, Eggs & Seafood', image: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=400&q=80', chips: isVi ? ['Trứng', 'Cá chẽm', 'Hải sản'] : ['Eggs', 'Sea Bass', 'Seafood'], productFilter: 'meats' },
    { id: 'dairy', name: isVi ? 'Sữa và phô mai' : 'Dairy & Cheese', image: 'https://images.unsplash.com/photo-1516448620398-c5f44bf9f441?auto=format&fit=crop&w=400&q=80', chips: isVi ? ['Phô mai dê', 'Sữa tươi'] : ['Goat Cheese', 'Fresh Milk'], productFilter: 'dairy' },
    { id: 'pantry', name: isVi ? 'Gạo và đồ khô' : 'Dry Food & Pantry', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&q=80', chips: isVi ? ['Gạo lứt', 'Gia vị', 'Đồ khô'] : ['Brown Rice', 'Spices', 'Pantry'], productFilter: 'pantry' },
    { id: 'healthy-gifts', name: isVi ? 'Quà tặng sức khỏe' : 'Healthy Gifts', image: 'https://images.unsplash.com/photo-1596368708356-6e1e1025d434?auto=format&fit=crop&w=400&q=80', chips: isVi ? ['Giỏ trái cây', 'Set quà'] : ['Fruit Baskets', 'Gift Sets'], productFilter: 'viet-fruits' },
  ];

  const handleTileClick = (catId: string, searchKey = '') => {
    onSelectCategory(catId, searchKey);
    document.getElementById('catalog-anchor')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-white py-12 border-b border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
          <div>
            <span className="text-xs font-black text-[#15803D] block mb-1">
              {isVi ? 'Mua theo nhóm thực phẩm' : 'Shop by food group'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#064E3B] ">
              {isVi ? 'Danh mục sản phẩm' : 'Browse Categories'}
            </h2>
            <p className="text-xs text-gray-600 mt-1">
              {isVi ? 'Chọn nhóm hàng để xem sản phẩm sạch kèm trạng thái bằng chứng và hồ sơ nhà cung cấp.' : 'Select a category to view clean-food products with supplier evidence status.'}
            </p>
          </div>
          <button onClick={() => handleTileClick('all', '')} className="text-xs font-black text-[#064E3B] hover:text-[#15803D] hover:underline mt-3 md:mt-0">
            {isVi ? 'Xem tất cả sản phẩm' : 'Show all items'}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <div
                key={cat.id}
                className={`group flex flex-col bg-gray-50 border rounded-lg overflow-hidden transition-all duration-200 shadow-sm hover:shadow-md ${isActive ? 'border-2 border-[#16A34A] ring-2 ring-emerald-50 bg-emerald-50/10' : 'border-gray-200'}`}
                id={`cat-tile-${cat.id}`}
              >
                <button tabIndex={-1} aria-hidden="true" onClick={() => handleTileClick(cat.productFilter)} className="relative h-20 overflow-hidden sm:h-28 cursor-pointer text-left">
                  <MarketImage src={cat.image} alt={cat.name} className="h-full w-full" tone="farm" />
                </button>
                <div className="p-3 flex-1 flex flex-col justify-between">
                  <h3><button onClick={() => handleTileClick(cat.productFilter)} className="min-h-8 text-left text-sm font-bold leading-5 text-[#064E3B] hover:underline">{cat.name}</button></h3>
                  <div className="mt-2 hidden flex-wrap gap-1 sm:flex">
                    {cat.chips.map((chip) => (
                      <button key={chip} onClick={() => handleTileClick(cat.productFilter, chip)} className="text-xs font-bold px-1.5 py-1 rounded bg-white hover:bg-emerald-50 hover:text-[#064E3B] border border-gray-200 text-gray-600">
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
