// Immutable source snapshot. Prices: https://viettelhome.com.vn/, checked 2026-11-30.
// H/T suffixes denote price areas, not separate products. See sourceNotes for conflicts.
type Price = { region: 'hanoi_inner' | 'hanoi_outer_provinces' | 'reference'; monthlyPrice: number; activationFee?: number; installationFee?: number }
export type HomePackage = {
  slug: string; name: string; catalogGroup: 'individual' | 'mesh' | 'entertainment' | 'business' | 'boarding'
  category: 'internet' | 'tv360'; speed: number; speedMax?: number; equipment: string[]
  description: string; conditions: string; prices: Price[]; sourceUrl: string; detailSourceUrl?: string
  sourceCheckedAt: string; sourceNotes: string; detailContent: ReturnType<typeof article>
}
const sourceUrl = 'https://viettelhome.com.vn/'
const sourceCheckedAt = '2026-11-30T00:00:00.000Z'
const upUrl = (code: string) => `https://www.viettelup.vn/internet/${code}`
const confirmation = 'Giá đã gồm VAT. Giá áp dụng và khả năng cung cấp cần xác nhận theo địa chỉ, hạ tầng và thời điểm đăng ký. Tốc độ thực tế phụ thuộc thiết bị và điều kiện kết nối.'
const areaNote = 'Hai mức giá dành cho nội thành Hà Nội và ngoại thành Hà Nội/các tỉnh thành. Ranh giới khu vực tính cước được xác nhận theo địa chỉ lắp đặt.'
const nodes = (type: 'heading' | 'paragraph', text: string, tag?: 'h2' | 'h3') => ({
  type, version: 1, direction: 'ltr' as const, format: '' as const, indent: 0,
  children: [{ type: 'text', version: 1, text, format: 0, detail: 0, mode: 'normal', style: '' }],
  ...(tag ? { tag } : {}),
})
function article(name: string, advantages: string, audience: string, faq: [string, string][], promotion?: string) {
  return { root: { type: 'root', version: 1, direction: 'ltr' as const, format: '' as const, indent: 0, children: [
    nodes('heading', `Điểm nổi bật của ${name}`, 'h2'), nodes('paragraph', advantages),
    nodes('heading', 'Nhu cầu sử dụng phù hợp', 'h2'), nodes('paragraph', audience),
    ...(promotion ? [nodes('heading', 'Ưu đãi trả trước', 'h2'), nodes('paragraph', promotion)] : []),
    nodes('heading', 'Đăng ký và khảo sát lắp đặt', 'h2'),
    nodes('paragraph', 'Chọn khu vực, bấm Đăng ký và gửi số điện thoại cùng địa chỉ. Nhân viên sẽ kiểm tra khả năng cung cấp, xác nhận chi phí và hẹn lịch khảo sát hoặc lắp đặt.'),
    nodes('heading', 'Giải đáp trước khi đăng ký', 'h2'),
    ...faq.flatMap(([question, answer]) => [nodes('heading', question, 'h3'), nodes('paragraph', answer)]),
  ] } }
}

// Amounts are transcribed independently for every variant, not inferred from a surcharge.
export const homePriceMatrix = [
  { code: 'NETVT1', speed: 300, mesh: 0, internet: [235000, 195000], tv: [255000, 215000], box: [275000, 235000] },
  { code: 'NETVT2', speed: 500, mesh: 0, internet: [265000, 240000], tv: [285000, 260000], box: [305000, 280000] },
  { code: 'MESHVT1', speed: 300, mesh: 1, internet: [255000, 210000], tv: [275000, 230000], box: [295000, 250000] },
  { code: 'MESHVT2', speed: 500, mesh: 2, internet: [289000, 245000], tv: [309000, 265000], box: [329000, 285000] },
  { code: 'MESHVT3', speed: 500, mesh: 3, internet: [359000, 299000], tv: [379000, 319000], box: [399000, 339000] },
] as const

const baseDetails: Record<string, { advantages: string; audience: string; devices: string }> = {
  NETVT1: { advantages: 'WiFi 6 giúp nhiều thiết bị chia sẻ kết nối hiệu quả hơn. Đường truyền 300 Mbps phục vụ học trực tuyến, công việc tại nhà và giải trí thường ngày.', audience: 'Hộ gia đình nhỏ khoảng 2–4 người, căn hộ hoặc nhà có diện tích vừa; ưu tiên chi phí gọn và không cần thêm điểm phát Mesh.', devices: 'Khoảng 10–15 thiết bị dùng đồng thời; hiệu quả phụ thuộc mức sử dụng và thiết bị.' },
  NETVT2: { advantages: 'Băng thông 500 Mbps–1 Gbps theo hạ tầng, đi cùng WiFi 6 cho các tác vụ xem video độ phân giải cao, họp trực tuyến và truyền tệp.', audience: 'Gia đình ở căn hộ diện tích vừa, cần tăng băng thông so với NETVT1 và thường sử dụng nhiều ứng dụng cùng lúc.', devices: 'Khoảng 10–15 thiết bị hoạt động đồng thời theo mô tả tham khảo; cần đánh giá thêm lưu lượng sử dụng.' },
  MESHVT1: { advantages: 'Một điểm Mesh bổ sung cho modem tạo hai khu vực phát WiFi. Các điểm phát dùng chung tên mạng, giúp việc di chuyển giữa phòng thuận tiện hơn.', audience: 'Căn hộ nhiều phòng hoặc nhà ống nhỏ cần mở rộng WiFi từ modem chính.', devices: 'Khoảng 20–25 thiết bị kết nối đồng thời trong điều kiện gia đình.' },
  MESHVT2: { advantages: 'Hai điểm Mesh cùng modem tạo ba khu vực phát WiFi. Băng thông 500 Mbps–1 Gbps phù hợp nhu cầu họp video, xem phim và dùng nhiều thiết bị trong nhà.', audience: 'Nhà nhiều tầng, căn hộ nhiều phòng hoặc gia đình có thiết bị nhà thông minh; cần khảo sát vị trí phát để giảm vùng sóng yếu.', devices: 'Khoảng 25–30 thiết bị hoạt động đồng thời theo điều kiện sử dụng.' },
  MESHVT3: { advantages: 'Ba thiết bị Mesh kết hợp modem tạo bốn khu vực phát WiFi. Kết nối 500 Mbps–1 Gbps hỗ trợ truyền dữ liệu lớn và sử dụng mạng tại nhiều phòng.', audience: 'Biệt thự, nhà cao tầng hoặc không gian rộng có nhiều TV, máy tính và thiết bị thông minh.', devices: 'Khoảng 30–40 thiết bị đồng thời; số lượng thực tế phụ thuộc tải và bố trí mạng.' },
}
const prepaid = 'Trả trước 12 tháng có ưu đãi thêm 1 tháng sử dụng theo chương trình áp dụng; xác nhận điều kiện khi đăng ký.'

export const homeCatalog: HomePackage[] = [
  ...(['internet', 'tv', 'box'] as const).flatMap((variant) => homePriceMatrix.map((base): HomePackage => {
    const tv = variant !== 'internet'
    const box = variant === 'box'
    const suffix = box ? '-truyen-hinh-box' : tv ? '-giaitri' : ''
    const name = `${base.code}${box ? ' + TV có đầu thu' : tv ? ' + TV không đầu thu' : ''}`
    const details = baseDetails[base.code]
    const equipment = ['1 Modem WiFi 6', ...(base.mesh ? [`${base.mesh} Mesh WiFi`] : []), ...(tv ? [box ? 'Truyền hình kèm đầu thu' : 'Truyền hình trên Smart TV, không đầu thu'] : [])]
    const description = `${base.code}: Internet ${base.speed === 300 ? '300 Mbps' : '500 Mbps–1 Gbps'}${base.mesh ? ` với ${base.mesh} điểm Mesh mở rộng WiFi` : ' với modem WiFi 6'}${tv ? box ? ', kết hợp truyền hình có đầu thu.' : ', kết hợp truyền hình không đầu thu.' : '.'}`
    // Only three television variants have a verified matching ViettelUp detail page.
    const matchingTvArticle = variant === 'tv' && ['NETVT1', 'NETVT2', 'MESHVT1'].includes(base.code)
    const detailSourceUrl = upUrl(matchingTvArticle ? `${base.code}_GIAITRI` : base.code)
    const faq: [string, string][] = [
      ['Cần chọn mức giá nào?', areaNote],
      ['Tốc độ sử dụng có cố định không?', 'Băng thông trên bảng là thông số gói. WiFi thực tế còn chịu ảnh hưởng của vật cản, khoảng cách và khả năng của thiết bị.'],
      ['Gói đáp ứng bao nhiêu thiết bị?', `${details.devices}${tv ? ' Con số này nói về kết nối Internet, không phải số màn hình truyền hình được xem cùng lúc.' : ''}`],
    ]
    if (tv) faq.push(['Có cần đầu thu truyền hình không?', box
      ? 'Đây là phương án có đầu thu. Nhân viên sẽ xác nhận loại đầu thu và khả năng kết nối với TV khi khảo sát.'
      : 'Phương án này dùng truyền hình trên Smart TV tương thích. Kiểm tra ứng dụng và quyền xem trước khi đăng ký; không bao gồm đầu thu.'])
    if (matchingTvArticle) faq.push(['TV360 có những tiện ích nào?', 'Bài giới thiệu nêu truyền hình, phim và tính năng xem lại; hỗ trợ đăng nhập 5 thiết bị, xem 2 thiết bị cùng lúc theo điều kiện gói. Quyền nội dung cần xác nhận tại thời điểm đăng ký.'])
    if (base.mesh) faq.push(['Có thể bố trí thêm điểm Mesh không?', 'Có thể đề nghị khảo sát mở rộng. Số lượng, vị trí và chi phí bổ sung được thống nhất theo mặt bằng thực tế.'])
    if (!base.mesh && !tv) faq.push(['Thời gian và công lắp đặt thế nào?', 'Thời gian tham khảo là 24–48 giờ tùy hạ tầng. Miễn công lắp đặt; phí hòa mạng được tách riêng trong bảng giá.'])
    const promotion = tv || base.code !== 'MESHVT2' ? prepaid : undefined
    return {
      slug: `${base.code.toLowerCase()}${suffix}`, name,
      catalogGroup: tv ? 'entertainment' : base.mesh ? 'mesh' : 'individual', category: tv ? 'tv360' : 'internet',
      speed: base.speed, ...(base.speed === 500 ? { speedMax: 1000 } : {}), equipment, description,
      conditions: `${confirmation} ${areaNote}${promotion ? ` ${promotion}` : ''}`,
      prices: (['hanoi_inner', 'hanoi_outer_provinces'] as const).map((region, index) => ({
        region, monthlyPrice: base[variant][index], activationFee: 300000,
        ...(!tv && !base.mesh ? { installationFee: 0 } : {}),
      })),
      sourceUrl, detailSourceUrl, sourceCheckedAt,
      sourceNotes: `Giá/tốc độ/khu vực theo Viettel Home. Viettel Up dùng vùng nội thành HN & TP.HCM; không lấy phạm vi đó thay cho nguồn giá. ${base.code === 'NETVT2' ? 'Trang NETVT2 Viettel Up ghi 500 Mbps; giữ dải 500 Mbps–1 Gbps từ Viettel Home. ' : ''}${base.code === 'MESHVT3' && !tv ? 'Không thêm TV360 từ thẻ gợi ý Viettel Up: Viettel Home tách riêng combo TV. ' : ''}${box ? 'Có đầu thu căn cứ tiêu đề nhóm Viettel Home; mô tả từng thẻ lặp Smart TV, không xác định model hay quyền TV360. ' : ''}${tv && !matchingTvArticle ? 'Không tìm thấy bài Viettel Up riêng khớp biến thể; chỉ tham khảo phần Internet của gói gốc, biên soạn phần TV từ Viettel Home.' : 'Nội dung viết lại từ bài chi tiết tương ứng, không sao chép nguyên văn.'}`,
      detailContent: article(name, `${details.advantages}${tv ? box ? ' Gói bổ sung phương án xem truyền hình qua đầu thu.' : ' Dịch vụ truyền hình được sử dụng trực tiếp trên Smart TV tương thích.' : ''}`, `${details.audience}${tv ? ' Phù hợp khi muốn gom nhu cầu Internet và xem truyền hình vào cùng gói.' : ''}`, faq, promotion),
    }
  })),
  ...[
    { code: 'VIP 200', slug: 'vip200', speed: 200, price: 800000, minimum: 5 },
    { code: 'VIP 500', slug: 'vip500', speed: 500, price: 1900000, minimum: 10 },
    { code: 'VIP 600', slug: 'vip600', speed: 600, price: 6600000, minimum: 30 },
  ].map((base): HomePackage => ({
    slug: base.slug, name: base.code, catalogGroup: 'business', category: 'internet', speed: base.speed,
    equipment: [], description: `Gói ${base.code} cho doanh nghiệp, băng thông ${base.speed} Mbps. Phương án thiết bị, cam kết đường truyền và IP cần xác nhận theo hợp đồng.`,
    conditions: `${confirmation} Bảng nguồn chưa nêu rõ đơn vị/phạm vi của tốc độ tối thiểu và ý nghĩa loại IP; không mặc định đó là băng thông quốc tế hay IP tĩnh. Phí hòa mạng, lắp đặt và khu vực áp dụng cần tư vấn.`,
    prices: [{ region: 'reference', monthlyPrice: base.price }], sourceUrl, sourceCheckedAt,
    sourceNotes: `Viettel Home ghi "Cam kết tốc độ tối thiểu: ${base.minimum}" và "Loại IP kèm theo: 1", không có đơn vị/định nghĩa. Không tìm thấy bài riêng tương ứng trên Viettel Up. Bài viết biên soạn từ thông số Viettel Home theo bố cục thông tin/lợi ích/đối tượng/đăng ký/FAQ.`,
    detailContent: article(base.code, `Gói cung cấp mức băng thông ${base.speed} Mbps trong nhóm Internet doanh nghiệp. Nên đối chiếu thêm yêu cầu ứng dụng, thời gian phục vụ và các điều khoản đường truyền trước khi chọn.`,
      'Doanh nghiệp vừa và lớn cần khảo sát kết nối cho văn phòng hoặc địa điểm kinh doanh.', [
        ['Gói có IP tĩnh hoặc cam kết quốc tế không?', 'Chưa đủ thông tin để xác nhận. Cần yêu cầu tư vấn ghi rõ loại IP, đơn vị và phạm vi cam kết trong phương án cung cấp.'],
        ['Đã bao gồm modem và phí lắp đặt chưa?', 'Bảng nguồn chưa công bố cấu hình thiết bị hay phí triển khai cho gói này. Những khoản này cần được báo riêng khi khảo sát.'],
        ['Mức giá có áp dụng cho địa chỉ của doanh nghiệp không?', 'Giá đang hiển thị là mức tham khảo từ bảng gói doanh nghiệp. Khả năng cung cấp cần kiểm tra theo địa chỉ.'],
      ]),
  })),
  ...[{ code: 'PUB 25', slug: 'pub25', price: 700000, rooms: 'dưới 25 phòng' }, { code: 'PUB 50', slug: 'pub50', price: 1000000, rooms: 'từ 25 đến 50 phòng' }].map((base): HomePackage => ({
    slug: base.slug, name: base.code, catalogGroup: 'boarding', category: 'internet', speed: 500, speedMax: 1000,
    equipment: [], description: `${base.code} dành cho nhà trọ, nhà nghỉ ${base.rooms}, băng thông 500 Mbps–1 Gbps. Khảo sát hệ thống để lựa chọn phương án phủ sóng cho các phòng.`,
    conditions: `${confirmation} Bảng gói chưa công bố số điểm phát, thiết bị, phí triển khai và phạm vi địa lý; cần khảo sát và xác nhận báo giá.`,
    prices: [{ region: 'reference', monthlyPrice: base.price }], sourceUrl, sourceCheckedAt,
    sourceNotes: 'Thông số và số phòng theo Viettel Home. Không tìm thấy bài riêng tương ứng trên Viettel Up; nội dung biên soạn theo bố cục tham khảo, không suy diễn số thiết bị hoặc phí lắp đặt.',
    detailContent: article(base.code, 'Phương án Internet phục vụ cơ sở lưu trú có nhiều phòng. Cần đánh giá đường dây và điểm phát theo mặt bằng để phân phối kết nối đến các khu vực sử dụng.',
      `Chủ nhà trọ hoặc nhà nghỉ quy mô ${base.rooms}.`, [
        ['Gói phù hợp bao nhiêu phòng?', `Phạm vi quy mô được giới thiệu cho ${base.code} là ${base.rooms}. Số người và mức sử dụng thực tế cần được đánh giá khi khảo sát.`],
        ['Có sẵn bao nhiêu thiết bị WiFi?', 'Chưa có cấu hình thiết bị công bố trong bảng gói. Không mặc định số Mesh hoặc modem; phương án được xác nhận sau khảo sát.'],
        ['Tốc độ này có dành riêng cho từng phòng không?', 'Bảng nguồn chỉ công bố băng thông gói, không cam kết mỗi phòng có một đường truyền riêng ở mức tốc độ đó.'],
      ]),
  })),
]

// Explicit historical seed scope only. Unrelated packages created by administrators are untouched.
export const supersededPackageSlugs = [
  'netvt01', 'meshvt01', 'netvt1-cam1', 'netvt2-cam1', 'meshvt1-cam1', 'meshvt2-cam1', 'meshvt3-cam1',
  'giga1', 'giga2', 'giga3', 'giga4', 'gigapro1', 'gigavip1',
]
