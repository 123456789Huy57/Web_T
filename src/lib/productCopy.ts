import { Product } from '../types';
import { Language } from './translation';

type LocalProductCopy = {
  name: string;
  description: string;
  storageAdvice?: string;
  nutritionNotes?: string;
  unit?: string;
};

const VI_PRODUCT_COPY: Record<string, LocalProductCopy> = {
  p1: {
    name: 'Xoài Cát Chu Đồng Tháp',
    description: 'Xoài Cát Chu thơm ngọt từ vùng Cao Lãnh, thịt mịn, ít xơ và vị ngọt tự nhiên rõ.',
    storageAdvice: 'Để ở nhiệt độ phòng đến khi chín thơm. Khi xoài đã chín, bảo quản lạnh trong túi thoáng khí tối đa 5 ngày.',
    nutritionNotes: 'Giàu vitamin A, vitamin C và chất xơ tự nhiên.',
    unit: 'kg',
  },
  p2: {
    name: 'Rau muống hữu cơ buổi sáng',
    description: 'Rau muống thu hoạch sớm, phù hợp xào nhanh hoặc nấu canh hằng ngày.',
    unit: 'bó',
  },
  p3: {
    name: 'Dâu tây ngọt Đà Lạt',
    description: 'Dâu Đà Lạt mọng nước, thơm nhẹ, được thu hái theo lứa nhỏ trong khí hậu mát.',
    unit: 'hộp',
  },
  p4: {
    name: 'Trứng gà thả vườn ăn thảo mộc',
    description: 'Trứng từ nhóm chăn nuôi thả vườn, hồ sơ đang được rà soát vì có khiếu nại về tuyên bố.',
    unit: '10 quả',
  },
  p5: {
    name: 'Gạo lứt thơm hữu cơ',
    description: 'Gạo lứt đóng gói từ Terra Rice Mills, phù hợp bữa ăn lành mạnh và nấu cơm hằng ngày.',
    unit: 'túi 2kg',
  },
  p6: {
    name: 'Phi lê cá chẽm ướp lạnh',
    description: 'Phi lê cá chẽm làm sạch, giao lạnh trong ngày, phù hợp áp chảo hoặc nấu canh chua.',
    unit: 'gói 500g',
  },
  p7: {
    name: 'Chanh dây vàng Việt Nam',
    description: 'Chanh dây thơm đậm, vị chua ngọt cân bằng, phù hợp pha nước hoặc làm món tráng miệng.',
    unit: 'kg',
  },
  p8: {
    name: 'Phô mai dê tươi Đà Lạt',
    description: 'Phô mai dê tươi sản xuất thủ công tại Đà Lạt, dùng cho salad hoặc bánh mì.',
    unit: 'bánh 200g',
  },
  p9: {
    name: 'Nấm bào ngư cao nguyên',
    description: 'Nấm bào ngư trồng trong nhà nấm khí hậu mát, vị ngọt nhẹ và dễ chế biến.',
    unit: 'gói 300g',
  },
  p10: {
    name: 'Dừa ngọt Bến Tre',
    description: 'Dừa nước ngọt từ Bến Tre, dùng ngon nhất khi ướp lạnh.',
    unit: 'trái',
  },
  p11: {
    name: 'Giỏ quà trái cây GreenChain',
    description: 'Giỏ trái cây tuyển chọn gồm xoài, dâu và dừa, phù hợp biếu tặng có hồ sơ thông tin đi kèm.',
    unit: 'giỏ',
  },
};

const VI_SUBCATEGORY_COPY: Record<string, string> = {
  'All Products': 'Tất cả sản phẩm',
  'Fresh Arrivals Today': 'Sản phẩm tươi hôm nay',
  'Fresh Fruits': 'Trái cây tươi',
  'Vietnamese Fruits': 'Trái cây Việt Nam',
  'Organic Food': 'Thực phẩm hữu cơ',
  'Vegetables & Mushrooms': 'Rau và nấm',
  'Meat, Eggs & Seafood': 'Thịt, trứng và hải sản',
  'Dairy & Cheese': 'Sữa và phô mai',
  'Dry Food & Pantry': 'Gạo và đồ khô',
  'Mangoes': 'Xoài',
  'Berries': 'Dâu',
  'Bananas': 'Chuối',
  'Coconuts': 'Dừa',
  'Passion Fruit': 'Chanh dây',
  'Spinach': 'Rau muống',
  'Strawberries': 'Dâu tây',
  'Eggs': 'Trứng',
  'Rice': 'Gạo',
  'Cheese': 'Phô mai',
  'Fruit Baskets': 'Giỏ trái cây',
};

const VI_CLAIM_COPY: Record<string, string> = {
  'VietGAP Certified Orchard': 'Vườn có hồ sơ VietGAP',
  'Zero Chemical Ripening Agent': 'Không dùng chất ép chín hóa học',
  'Organic, Peer-Checked by Farmers': 'Nhóm nông hộ tự kiểm tra chéo theo quy tắc hữu cơ',
  'Arsenic-Free Aquifer Water Irrigated': 'Tưới bằng nguồn nước được khai báo không nhiễm asen',
  'Soil-Less Coco Coir Cultured': 'Trồng trên giá thể xơ dừa',
  'No Antibiotics Administered': 'Tuyên bố không dùng kháng sinh',
  'Organic Certified Grain': 'Gạo có chứng nhận hữu cơ (mẫu)',
  'Chilled Vessel Cold Chain': 'Có tuyên bố chuỗi lạnh khi vận chuyển',
  'Heavy Metal Free Soil Profile': 'Hồ sơ đất/nước không phát hiện kim loại nặng',
  'Goat Milk Source Profile': 'Hồ sơ nguồn sữa dê',
  'Grown on Pest-Free Substrate': 'Trồng trên giá thể kiểm soát sâu bệnh',
  'Untreated Coastline Soil': 'Tuyên bố đất ven biển chưa xử lý hóa chất',
  'Curated Fruit Basket With Residue Screening': 'Giỏ trái cây có rà soát dư lượng',
  'Third-Party Lab Test': 'Phiếu kiểm nghiệm bên thứ ba',
  'Government Certificate': 'Giấy chứng nhận cơ quan quản lý',
  'Soil/Water Sample': 'Mẫu đất/nước',
  'Geotagged Photo/Video': 'Ảnh/video có metadata vị trí',
  'Supplier Self-Declaration': 'Nhà cung cấp tự khai báo',
};

export function productName(product: Product, language: Language): string {
  return language === 'vi' ? VI_PRODUCT_COPY[product.id]?.name || product.name : product.name;
}

export function productDescription(product: Product, language: Language): string {
  return language === 'vi' ? VI_PRODUCT_COPY[product.id]?.description || product.description : product.description;
}

export function productStorageAdvice(product: Product, language: Language): string | undefined {
  return language === 'vi' ? VI_PRODUCT_COPY[product.id]?.storageAdvice || product.storageAdvice : product.storageAdvice;
}

export function productNutritionNotes(product: Product, language: Language): string | undefined {
  return language === 'vi' ? VI_PRODUCT_COPY[product.id]?.nutritionNotes || product.nutritionNotes : product.nutritionNotes;
}

export function productUnit(product: Product, language: Language): string {
  return language === 'vi' ? VI_PRODUCT_COPY[product.id]?.unit || product.unit : product.unit;
}

export function displaySubcategory(value: string, language: Language): string {
  return language === 'vi' ? VI_SUBCATEGORY_COPY[value] || value : value;
}

export function displayClaimText(value: string, language: Language): string {
  return language === 'vi' ? VI_CLAIM_COPY[value] || value : value;
}
